"use client";

import { useMemo, useRef, useState } from "react";
import Link from "next/link";
import Script from "next/script";
import { addDays, format } from "date-fns";
import { formatInTimeZone } from "date-fns-tz";
import { track } from "@vercel/analytics";

type Slot={start:string;time:string;available:boolean};
declare global { interface Window { turnstile?: { render:(element:HTMLElement,options:{sitekey:string;size:"flexible";callback:(token:string)=>void;"expired-callback":()=>void})=>string; reset:(id:string)=>void } } }

export function BookingForm({initialDuration=15}:{initialDuration?:15|30}){
  const [duration,setDuration]=useState<15|30>(initialDuration);
  const [step,setStep]=useState(1),[date,setDate]=useState(""),[slot,setSlot]=useState(""),[slots,setSlots]=useState<Slot[]>([]);
  const [loading,setLoading]=useState(false),[message,setMessage]=useState(""),[token,setToken]=useState("");
  const [serviceUnavailable,setServiceUnavailable]=useState(false);
  const [idempotencyKey,setIdempotencyKey]=useState(()=>crypto.randomUUID());
  const turnstileEl=useRef<HTMLDivElement>(null),widgetId=useRef("");
  const dates=useMemo(()=>{const today=formatInTimeZone(new Date(),"Asia/Shanghai","yyyy-MM-dd");return Array.from({length:31},(_,i)=>{const d=addDays(new Date(`${today}T00:00:00`),i);return {value:format(d,"yyyy-MM-dd"),label:i===0?"今天":format(d,"M月d日")}})},[]);
  function showCallFallback(){setServiceUnavailable(true);setMessage("");setDate("");setSlot("");setSlots([])}
  async function beginBooking(value:15|30){setDuration(value);track(`booking_duration_${value}`);setLoading(true);try{const response=await fetch("/api/availability");if(!response.ok){showCallFallback();return}setStep(2)}catch{showCallFallback()}finally{setLoading(false)}}
  async function chooseDate(value:string){setDate(value);setSlot("");if(!value)return;setLoading(true);try{const response=await fetch(`/api/availability?date=${value}`);if(!response.ok){showCallFallback();return}const body=await response.json();setSlots(body.slots??[])}catch{showCallFallback()}finally{setLoading(false)}}
  const renderTurnstile=()=>{if(window.turnstile&&turnstileEl.current&&!widgetId.current){widgetId.current=window.turnstile.render(turnstileEl.current,{sitekey:process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY??"1x00000000000000000000AA",size:"flexible",callback:setToken,"expired-callback":()=>setToken("")})}};
  async function submit(e:React.FormEvent<HTMLFormElement>){
    e.preventDefault();setLoading(true);setMessage("");
    const form=new FormData(e.currentTarget);
    const payload={durationMinutes:duration,slotStart:slot,name:form.get("name"),phone:form.get("phone"),email:form.get("email"),company:form.get("company"),consent:form.get("consent")==="on",turnstileToken:token};
    try{const response=await fetch("/api/bookings",{method:"POST",headers:{"content-type":"application/json","idempotency-key":idempotencyKey},body:JSON.stringify(payload)});const body=await response.json().catch(()=>({}));if(response.status===503){track("booking_submit_failed",{duration});showCallFallback();return}if(!response.ok){const fieldMessage=body.fields?Object.values(body.fields).flat().find(Boolean):null;setMessage(typeof fieldMessage==="string"?fieldMessage:typeof body.error==="string"?body.error:"提交失败，请稍后重试。");track("booking_submit_failed",{duration});return}track("booking_submit_success",{duration});setMessage(`预约成功，编号：${body.referenceNo}。数程将在约定时间主动致电。`);setStep(4)}
    catch{track("booking_submit_failed",{duration});showCallFallback()}
    finally{setLoading(false)}
  }
  function reset(){setStep(1);setDate("");setSlot("");setMessage("");setIdempotencyKey(crypto.randomUUID());if(widgetId.current)window.turnstile?.reset(widgetId.current)}
  return <div className="booking-box">
    {!serviceUnavailable&&<Script src="https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit" strategy="afterInteractive" onLoad={renderTurnstile}/>}
    {serviceUnavailable?<div className="booking-fallback" role="status"><h2>直接电话沟通</h2><p>在线预约正在配置中，现阶段可直接拨打 131 8273 0823 与数程沟通。</p><a className="button" href="tel:13182730823">立即拨打</a></div>:<>
    <div className="booking-progress" aria-label="预约进度">{["选择时长","选择时间","联系信息"].map((x,i)=><span className={step>=i+1?"active":""} key={x}><i>{i+1}</i>{x}</span>)}</div>
    {step===1&&<div className="booking-step"><h2>您想先沟通多久？</h2><p>无需准备完整需求，选择更适合当前情况的沟通方式。</p><div className="duration-options"><button disabled={loading} onClick={()=>void beginBooking(15)}><strong>15 分钟</strong><span>快速沟通</span><p>适合说明一个明确问题，先判断方向。</p></button><button disabled={loading} onClick={()=>void beginBooking(30)}><strong>30 分钟</strong><span>完整初步沟通</span><p>适合涉及多个环节，希望较完整了解现状。</p></button></div></div>}
    {step===2&&<div className="booking-step"><button className="back" onClick={()=>setStep(1)}>← 返回选择时长</button><h2>选择日期和时间</h2><p>以下时间均为北京时间（Asia/Shanghai），数程将在约定时间主动致电。</p><label>预约日期<select value={date} onChange={e=>void chooseDate(e.target.value)}><option value="">请选择日期</option>{dates.map(d=><option key={d.value} value={d.value}>{d.label}</option>)}</select></label>{loading?<p>正在读取时间…</p>:date&&<div className="slot-grid">{slots.map(s=><button disabled={!s.available} className={slot===s.start?"selected":""} onClick={()=>setSlot(s.start)} key={s.start}>{s.time}{!s.available&&<small>已约</small>}</button>)}</div>}<button className="button booking-next" disabled={!slot} onClick={()=>setStep(3)}>下一步</button></div>}
    {step===3&&<form className="booking-step" onSubmit={submit}><button type="button" className="back" onClick={()=>setStep(2)}>← 返回选择时间</button><h2>留下联系方式</h2><p>{date} · {slots.find(s=>s.start===slot)?.time} · {duration} 分钟</p><div className="form-grid"><label>称呼 <em>*</em><input name="name" required maxLength={50} autoComplete="name"/></label><label>手机号 <em>*</em><input name="phone" required type="tel" inputMode="tel" pattern="1[3-9][0-9]{9}" autoComplete="tel"/></label><label>邮箱 <em>*</em><input name="email" required type="email" autoComplete="email"/></label><label>公司名称（选填）<input name="company" maxLength={100} autoComplete="organization"/></label></div><label className="consent"><input name="consent" type="checkbox" required/> <span>我已阅读并同意<Link href="/privacy" target="_blank">《隐私政策》</Link>，同意数程为预约沟通之目的收集和使用上述信息。</span></label><div ref={turnstileEl} className="turnstile"/><button className="button submit-button" disabled={loading||!token}>{loading?"正在提交…":"确认预约"}</button>{message&&<p className="form-message" role="alert">{message}</p>}</form>}
    {step===4&&<div className="booking-success" role="status"><span>✓</span><h2>预约已确认</h2><p>{message}</p><p>确认邮件会发送到您填写的邮箱。如需调整，请直接致电。</p><button className="button button-outline" onClick={reset}>再预约一次</button></div>}
    </>}
  </div>
}
