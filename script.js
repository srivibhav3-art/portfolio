const form=document.getElementById("contactForm");
const status=document.getElementById("formStatus");
const btn=document.getElementById("sendBtn");
form?.addEventListener("submit",async e=>{
 e.preventDefault();
 btn.disabled=true; btn.textContent="Sending...";
 status.textContent="";
 try{
   const res=await fetch("/api/contact",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(Object.fromEntries(new FormData(form)))});
   const data=await res.json().catch(()=>({}));
   if(!res.ok) throw new Error(data.error||"Unable to send message.");
   status.textContent="Message sent successfully. Thank you!";
   form.reset();
 }catch(err){
   status.textContent=err.message+" You can also email srivibhav1@gmail.com directly.";
 }finally{
   btn.disabled=false; btn.textContent="Send Message ↗";
 }
});
