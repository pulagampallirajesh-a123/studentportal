import test from 'node:test';
import assert from 'node:assert/strict';
import { spawn } from 'node:child_process';
const port=3199; const base=`http://127.0.0.1:${port}`; let child;
test.before(async()=>{child=spawn('node',['server/index.js'],{env:{...process.env,PORT:String(port),SESSION_SECRET:'test-secret'},stdio:'ignore'}); await new Promise(r=>setTimeout(r,1200));});
test.after(()=>child?.kill());
async function req(path,opts={}){return fetch(base+path,{...opts,headers:{'content-type':'application/json',...(opts.headers||{})}})}
async function login(username,password){const r=await req('/api/auth/login',{method:'POST',body:JSON.stringify({username,password})});return {r,cookie:r.headers.get('set-cookie')?.split(';')[0]};}
test('health endpoint works',async()=>assert.equal((await req('/api/health')).status,200));
test('invalid login is rejected',async()=>assert.equal((await req('/api/auth/login',{method:'POST',body:JSON.stringify({username:'bad',password:'bad'})})).status,401));
test('student login returns student role',async()=>{const {r}=await login('STU001','Student@123');const j=await r.json();assert.equal(r.status,200);assert.equal(j.user.role,'student');});
test('login validates required fields',async()=>assert.equal((await req('/api/auth/login',{method:'POST',body:JSON.stringify({username:'',password:''})})).status,400));
test('student records are scoped to the signed-in student',async()=>{const {cookie}=await login('STU001','Student@123');const r=await req('/api/marks',{headers:{cookie}});const j=await r.json();assert.equal(r.status,200);assert.equal(j.marks.length,5);assert.ok(j.marks.every(x=>x.student_id===1));});
test('student cannot access administrator routes',async()=>{const {cookie}=await login('STU001','Student@123');assert.equal((await req('/api/admin/students',{headers:{cookie}})).status,403);});
test('administrator can access protected management routes',async()=>{const {cookie}=await login('admin','Admin@123');const r=await req('/api/admin/attendance',{headers:{cookie}});const j=await r.json();assert.equal(r.status,200);assert.ok(j.attendance.length>=25);assert.equal(j.attendance[0].percentage>=0,true);});
test('attendance validation prevents impossible records',async()=>{const {cookie}=await login('admin','Admin@123');const r=await req('/api/admin/attendance',{method:'POST',headers:{cookie},body:JSON.stringify({student_id:1,subject_id:1,conducted:10,attended:11})});assert.equal(r.status,400);});
