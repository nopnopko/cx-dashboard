/* data.jsx — i18n, channel/status config, sample data, icons. Attaches to window. */

/* ---------------- ICONS (inline SVG) ---------------- */
const I = {
  voice: '<path d="M6.6 10.8a12 12 0 0 0 4.6 4.6l1.5-1.5a1 1 0 0 1 1-.24 9.6 9.6 0 0 0 3 .48 1 1 0 0 1 1 1V19a1 1 0 0 1-1 1A15 15 0 0 1 4 5a1 1 0 0 1 1-1h2.4a1 1 0 0 1 1 1 9.6 9.6 0 0 0 .48 3 1 1 0 0 1-.24 1z" fill="currentColor"/>',
  email: '<path d="M3 5h18a1 1 0 0 1 1 1v12a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1zm9 7L4 7v1l8 5 8-5V7z" fill="currentColor"/>',
  line: '<path d="M12 3C6.5 3 2 6.6 2 11c0 3.9 3.5 7.2 8.3 7.9.3.06.7.2.8.46.1.24.07.6.03.85l-.13.8c-.04.24-.2.93.82.5 1-.42 5.5-3.24 7.5-5.55C20.6 14.7 22 13 22 11c0-4.4-4.5-8-10-8zM8 13.4H6.4a.4.4 0 0 1-.4-.4V9.6a.4.4 0 1 1 .8 0v3h1.2a.4.4 0 1 1 0 .8zm1.7-.4a.4.4 0 0 1-.8 0V9.6a.4.4 0 1 1 .8 0V13zm4 0a.4.4 0 0 1-.28.38.4.4 0 0 1-.45-.15l-1.7-2.3V13a.4.4 0 1 1-.8 0V9.6a.4.4 0 0 1 .73-.23l1.7 2.3V9.6a.4.4 0 1 1 .8 0V13zm2.9-2.1a.4.4 0 1 1 0 .8h-1.2v.5h1.2a.4.4 0 1 1 0 .8h-1.6a.4.4 0 0 1-.4-.4V9.6a.4.4 0 0 1 .4-.4h1.6a.4.4 0 1 1 0 .8h-1.2v.5z" fill="currentColor"/>',
  traffy: '<path d="M12 2a7 7 0 0 0-7 7c0 4.5 7 13 7 13s7-8.5 7-13a7 7 0 0 0-7-7zm0 9.5A2.5 2.5 0 1 1 12 6.5a2.5 2.5 0 0 1 0 5z" fill="currentColor"/>',
  pantip: '<path d="M12 3C6.9 3 3 6.3 3 10.4c0 2.3 1.3 4.3 3.3 5.7-.1.9-.6 2.3-1.5 3.4 0 0 2.6-.4 4.4-1.7.9.2 1.8.3 2.8.3 5.1 0 9-3.3 9-7.4S17.1 3 12 3z" fill="currentColor"/>',
  twitter: '<path d="M18.2 3h3.3l-7.2 8.2L22.8 21h-6.6l-5.2-6.8L4.9 21H1.6l7.7-8.8L1.2 3h6.8l4.7 6.2zm-1.2 16h1.8L7.1 4.9H5.2z" fill="currentColor"/>',
  facebook: '<path d="M22 12a10 10 0 1 0-11.6 9.9v-7H7.9V12h2.5V9.8c0-2.5 1.5-3.9 3.8-3.9 1.1 0 2.2.2 2.2.2v2.5h-1.2c-1.2 0-1.6.75-1.6 1.5V12h2.7l-.43 2.9h-2.3v7A10 10 0 0 0 22 12z" fill="currentColor"/>',
  whatsapp: '<path d="M12 2a10 10 0 0 0-8.6 15l-1.3 4.8 4.9-1.3A10 10 0 1 0 12 2zm0 2a8 8 0 0 1 6.6 12.5L18 18l.5-2A8 8 0 1 1 12 4z" fill="currentColor"/>',
};
const ICON = {
  gear:'<path d="M19.4 13a7.8 7.8 0 0 0 0-2l2-1.5-2-3.4-2.4 1a7.6 7.6 0 0 0-1.7-1l-.4-2.6h-4l-.4 2.6a7.6 7.6 0 0 0-1.7 1l-2.4-1-2 3.4L4.6 11a7.8 7.8 0 0 0 0 2l-2 1.5 2 3.4 2.4-1c.5.4 1.1.7 1.7 1l.4 2.6h4l.4-2.6c.6-.3 1.2-.6 1.7-1l2.4 1 2-3.4zM12 15a3 3 0 1 1 0-6 3 3 0 0 1 0 6z" fill="currentColor"/>',
  user:'<path d="M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8zm0 2c-3.3 0-8 1.7-8 5v1h16v-1c0-3.3-4.7-5-8-5z" fill="currentColor"/>',
  globe:'<path d="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zm6.9 6h-2.9a15 15 0 0 0-1.3-3.3A8 8 0 0 1 18.9 8zM12 4c.8 1.1 1.4 2.5 1.8 4h-3.6c.4-1.5 1-2.9 1.8-4zM4.3 14a8 8 0 0 1 0-4h3.3a16 16 0 0 0 0 4zm.8 2h2.9c.3 1.2.8 2.3 1.3 3.3A8 8 0 0 1 5.1 16zM8 8H5.1a8 8 0 0 1 4.2-3.3C8.8 5.7 8.3 6.8 8 8zm4 12c-.8-1.1-1.4-2.5-1.8-4h3.6c-.4 1.5-1 2.9-1.8 4zm2.2-6H9.8a14 14 0 0 1 0-4h4.4a14 14 0 0 1 0 4zm.5 5.3c.5-1 1-2.1 1.3-3.3h2.9a8 8 0 0 1-4.2 3.3zM16.4 14a16 16 0 0 0 0-4h3.3a8 8 0 0 1 0 4z" fill="currentColor"/>',
  palette:'<path d="M12 2a10 10 0 0 0 0 20c1.7 0 2-1.3 2-2 0-.5-.2-.9-.5-1.2-.3-.3-.5-.7-.5-1.3 0-1 .8-1.5 1.7-1.5H17a5 5 0 0 0 5-5c0-4.7-4.5-8-10-8zM6.5 12a1.5 1.5 0 1 1 0-3 1.5 1.5 0 0 1 0 3zm3-4a1.5 1.5 0 1 1 0-3 1.5 1.5 0 0 1 0 3zm5 0a1.5 1.5 0 1 1 0-3 1.5 1.5 0 0 1 0 3zm3 4a1.5 1.5 0 1 1 0-3 1.5 1.5 0 0 1 0 3z" fill="currentColor"/>',
  logout:'<path d="M16 17l5-5-5-5v3H9v4h7v3zM4 4h8v2H6v12h6v2H4a1 1 0 0 1-1-1V5a1 1 0 0 1 1-1z" fill="currentColor"/>',
  check:'<path d="M20 6L9 17l-5-5" stroke="currentColor" stroke-width="3" fill="none" stroke-linecap="round" stroke-linejoin="round"/>',
  plus:'<path d="M12 5v14M5 12h14" stroke="currentColor" stroke-width="2" fill="none" stroke-linecap="round"/>',
  x:'<path d="M18 6L6 18M6 6l12 12" stroke="currentColor" stroke-width="2" fill="none" stroke-linecap="round"/>',
  chevron:'<path d="M9 6l6 6-6 6" stroke="currentColor" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round"/>',
  dots:'<path d="M12 8a2 2 0 1 0 0-4 2 2 0 0 0 0 4zm0 6a2 2 0 1 0 0-4 2 2 0 0 0 0 4zm0 6a2 2 0 1 0 0-4 2 2 0 0 0 0 4z" fill="currentColor"/>',
  grid:'<path d="M4 4h7v7H4zM13 4h7v7h-7zM4 13h7v7H4zM13 13h7v7h-7z" fill="currentColor"/>',
  caret:'<path d="M7 10l5 5 5-5z" fill="currentColor"/>',
  msg:'<path d="M4 4h16a1 1 0 0 1 1 1v11a1 1 0 0 1-1 1H8l-4 4V5a1 1 0 0 1 1-1z" fill="currentColor"/>',
  refresh:'<path d="M4 12a8 8 0 0 1 14-5.3L20 4v6h-6l2.3-2.3A6 6 0 0 0 6 12zm16 0a8 8 0 0 1-14 5.3L4 20v-6h6l-2.3 2.3A6 6 0 0 0 18 12z" fill="currentColor"/>',
  bell:'<path d="M12 22a2.2 2.2 0 0 0 2.2-2H9.8A2.2 2.2 0 0 0 12 22zm7-6v-5a7 7 0 0 0-5-6.7V4a2 2 0 1 0-4 0v.3A7 7 0 0 0 5 11v5l-2 2v1h18v-1z" fill="currentColor"/>',
  expand:'<path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5" stroke="currentColor" stroke-width="2" fill="none" stroke-linecap="round"/>',
};

/* ---------------- CHANNELS ---------------- */
const CHANNELS = [
  { key:'voice',    color:'#16a34a', voice:true  },
  { key:'email',    color:'#d97706', voice:false },
  { key:'line',     color:'#06C755', voice:false },
  { key:'traffy',   color:'#f4511e', voice:false },
  { key:'pantip',   color:'#7c4dff', voice:false },
  { key:'twitter',  color:'#1d1d1f', voice:false },
  { key:'facebook', color:'#1877F2', voice:false },
  { key:'whatsapp', color:'#25D366', voice:false },
];

/* ---------------- AGENT STATUSES ---------------- */
const STATUSES = [
  { key:'available',  color:'#16a34a', count:5  },
  { key:'receiving',  color:'#0891b2', count:0  },
  { key:'talking',    color:'#2563eb', count:21 },
  { key:'job_assign', color:'#7c3aed', count:4  },
  { key:'unavailable',color:'#dc2626', count:8  },
  { key:'complain',   color:'#e11d48', count:5  },
  { key:'lunch',      color:'#d97706', count:14 },
  { key:'outbound',   color:'#0d9488', count:2  },
  { key:'private',    color:'#6366f1', count:6  },
  { key:'wrapup',     color:'#9333ea', count:1  },
  { key:'typing_doc', color:'#0284c7', count:5  },
];

/* ---------------- SAMPLE AGENTS ---------------- */
const TH_NAMES = ['เรียงณ์ หลีแก้','กัณฐิกา เมืองคำ','นพคุณ เกียพิชัยภูมิ','รัชภัทร แข็งแรง','มนต์สิรี บงกชพันธ์','ปวีร์ เลิศวรกุล','สิรินดา ภู่ระหงษ์','ธนกฤต อัศวเดชา','อรนลิน เกตุสุวรรณ','พิมพ์ชนก ดิษฐโชติ','ก้องภพ วงศ์อารีย์','ชญาดา เรืองไกร','ภัทรพล สินสมุทร','วรินทร เพ็ชรกุล','ณัฐวดี อินทโชติ','ธีรเดช มหาผล','กฤษณะ บุญฤทธิ์','พรนภา จันทร์เพ็ญ','อดิเทพ ศรีสุข','มนัสนันท์ วัฒนะ'];
function randTime(){ const h=String(7+Math.floor(Math.random()*3)).padStart(2,'0'); const m=String(Math.floor(Math.random()*60)).padStart(2,'0'); const s=String(Math.floor(Math.random()*60)).padStart(2,'0'); return `${h}.${m}.${s}`; }
const STATUS_KEYS = STATUSES.map(s=>s.key);
const AGENTS = TH_NAMES.map((nm,i)=>({
  id:i+1, name:nm,
  ext: 3000+Math.floor(Math.random()*1900),
  status: STATUS_KEYS[Math.floor(Math.random()*STATUS_KEYS.length)],
  inTime: Math.floor(Math.random()*3600),
  login: randTime(),
}));

/* ---------------- SAMPLE QUEUE ITEMS ---------------- */
const QUEUE_ITEMS = [
  { id:1, source:'สมาชิกหมายเลข 7452177', dir:'inbound', cat:'Pantip',  ctype:'social', channel:'pantip',  wait:42 },
  { id:2, source:'089-xxx-4471',          dir:'inbound', cat:'สอบถามสิทธิ', ctype:'voice', channel:'voice', wait:18 },
  { id:3, source:'คุณ สมหญิง ใจดี',        dir:'inbound', cat:'ร้องเรียน', ctype:'line',  channel:'line',    wait:95 },
  { id:4, source:'traffy#TF-88213',        dir:'inbound', cat:'แจ้งปัญหา', ctype:'social', channel:'traffy',  wait:7 },
  { id:5, source:'@nhso_user',             dir:'inbound', cat:'สอบถามทั่วไป', ctype:'social', channel:'twitter', wait:33 },
  { id:6, source:'support@health.go.th',   dir:'inbound', cat:'เอกสาร', ctype:'email',  channel:'email',   wait:120 },
  { id:7, source:'02-xxx-7788',            dir:'outbound',cat:'ติดตามผล', ctype:'voice', channel:'voice',  wait:0 },
];

/* ---------------- i18n ---------------- */
const I18N = {
  th:{
    appName:'ศูนย์บริการประชาชน', brandSub:'นพ คอมพานี',
    nav_record:'บันทึก', nav_score:'คะแนน', nav_monitor:'มอนิเตอร์', nav_wallboard:'Wallboard',
    myStatus:'สถานะ', logout:'ออกจากระบบ', profile:'โปรไฟล์', settings:'ตั้งค่า',
    language:'ภาษา', theme:'ธีม', light:'สว่าง', dark:'มืด', role:'หัวหน้าทีม (Supervisor)',
    channels:'ช่องทางการติดต่อ', addWidget:'เพิ่มวิดเจ็ต', addChannel:'เพิ่มช่องทาง',
    queue:'รอคิว', inservice:'กำลังบริการ', answer:'รับสาย', abandon:'สละสาย', overflow:'ล้นคิว', outbound:'โทรออก', avgwait:'รอเฉลี่ย', sla:'SLA', live:'เรียลไทม์',
    tab_queue:'คิวรอ', tab_inservice:'กำลังบริการ', tab_wait:'รออนุมัติ', tab_category:'สรุปหมวดหมู่',
    tab_default:'ทั้งหมด', tab_super:'สถานะหัวหน้า', tab_break:'พักสาย', tab_new:'พนักงานใหม่',
    selectQueue:'เลือกคิว', voiceQ:'คิว Voice', nonvoiceQ:'คิว Non-Voice', allQueues:'ทุกคิว',
    col_action:'จัดการ', col_source:'แหล่งที่มา', col_dir:'ทิศทาง', col_cat:'หมวดหมู่', col_ctype:'ประเภทช่องทาง', col_channel:'ช่องทาง', col_wait:'เวลารอ',
    col_name:'ชื่อ', col_ext:'หมายเลข', col_status:'สถานะ', col_intime:'ระยะเวลา', col_login:'เข้าระบบครั้งแรก',
    inbound:'รับเข้า', outboundDir:'โทรออก',
    selected:'เลือกแล้ว', people:'คน', changeTo:'เปลี่ยนเป็น', apply:'ยืนยัน', cancel:'ยกเลิก', clear:'ล้าง',
    bulkDone:'เปลี่ยนสถานะเรียบร้อย', selectAll:'เลือกทั้งหมด',
    empty:'ไม่มีข้อมูลตรงกับตัวกรอง', searchAgent:'ค้นหาพนักงาน...',
    st_available:'พร้อมรับสาย', st_receiving:'กำลังรับสาย', st_talking:'สนทนา', st_job_assign:'มอบหมายงาน', st_unavailable:'ไม่พร้อม', st_complain:'ร้องเรียน', st_lunch:'พักเที่ยง', st_outbound:'โทรออก', st_private:'ส่วนตัว', st_wrapup:'สรุปงาน', st_typing_doc:'พิมพ์เอกสาร',
    ch_voice:'Voice', ch_email:'Email', ch_line:'LINE', ch_traffy:'Traffy Fondue', ch_pantip:'Pantip', ch_twitter:'X (Twitter)', ch_facebook:'Facebook', ch_whatsapp:'WhatsApp',
  },
  en:{
    appName:'Citizen Service Center', brandSub:'Nop Company',
    nav_record:'Record', nav_score:'Score', nav_monitor:'Monitor', nav_wallboard:'Wallboard',
    myStatus:'Status', logout:'Logout', profile:'Profile', settings:'Settings',
    language:'Language', theme:'Theme', light:'Light', dark:'Dark', role:'Team Supervisor',
    channels:'Contact Channels', addWidget:'Add widget', addChannel:'Add channel',
    queue:'Queue', inservice:'In service', answer:'Answer', abandon:'Abandon', overflow:'Overflow', outbound:'Outbound', avgwait:'Avg wait', sla:'SLA', live:'live',
    tab_queue:'Queue', tab_inservice:'In service', tab_wait:'Wait approve', tab_category:'Category summary',
    tab_default:'All', tab_super:'Supervisor', tab_break:'On break', tab_new:'New staff',
    selectQueue:'Select queue', voiceQ:'Voice queues', nonvoiceQ:'Non-voice queues', allQueues:'All queues',
    col_action:'Action', col_source:'Source', col_dir:'Direction', col_cat:'Category', col_ctype:'Channel type', col_channel:'Channel', col_wait:'Wait',
    col_name:'Name', col_ext:'Extension', col_status:'Status', col_intime:'Status in time', col_login:'First login',
    inbound:'Inbound', outboundDir:'Outbound',
    selected:'Selected', people:'agents', changeTo:'Change to', apply:'Apply', cancel:'Cancel', clear:'Clear',
    bulkDone:'Status updated', selectAll:'Select all',
    empty:'No agents match the filter', searchAgent:'Search agent...',
    st_available:'Available', st_receiving:'Receiving', st_talking:'Talking', st_job_assign:'Job assign', st_unavailable:'Unavailable', st_complain:'Complain', st_lunch:'Lunch', st_outbound:'Outbound', st_private:'Private', st_wrapup:'Wrap-up', st_typing_doc:'Typing doc',
    ch_voice:'Voice', ch_email:'Email', ch_line:'LINE', ch_traffy:'Traffy Fondue', ch_pantip:'Pantip', ch_twitter:'X (Twitter)', ch_facebook:'Facebook', ch_whatsapp:'WhatsApp',
  },
  zh:{
    appName:'市民服务中心', brandSub:'Nop 公司',
    nav_record:'记录', nav_score:'评分', nav_monitor:'监控', nav_wallboard:'看板',
    myStatus:'状态', logout:'退出登录', profile:'个人资料', settings:'设置',
    language:'语言', theme:'主题', light:'浅色', dark:'深色', role:'团队主管',
    channels:'联络渠道', addWidget:'添加组件', addChannel:'添加渠道',
    queue:'排队', inservice:'服务中', answer:'接听', abandon:'放弃', overflow:'溢出', outbound:'外呼', avgwait:'平均等待', sla:'SLA', live:'实时',
    tab_queue:'排队', tab_inservice:'服务中', tab_wait:'待审批', tab_category:'分类汇总',
    tab_default:'全部', tab_super:'主管状态', tab_break:'休息', tab_new:'新员工',
    selectQueue:'选择队列', voiceQ:'语音队列', nonvoiceQ:'非语音队列', allQueues:'全部队列',
    col_action:'操作', col_source:'来源', col_dir:'方向', col_cat:'分类', col_ctype:'渠道类型', col_channel:'渠道', col_wait:'等待',
    col_name:'姓名', col_ext:'分机', col_status:'状态', col_intime:'状态时长', col_login:'首次登录',
    inbound:'呼入', outboundDir:'外呼',
    selected:'已选择', people:'人', changeTo:'更改为', apply:'确认', cancel:'取消', clear:'清除',
    bulkDone:'状态已更新', selectAll:'全选',
    empty:'没有符合筛选的座席', searchAgent:'搜索座席...',
    st_available:'空闲', st_receiving:'接入中', st_talking:'通话中', st_job_assign:'任务分配', st_unavailable:'不可用', st_complain:'投诉', st_lunch:'午餐', st_outbound:'外呼', st_private:'私人', st_wrapup:'话后处理', st_typing_doc:'录入文档',
    ch_voice:'语音', ch_email:'邮件', ch_line:'LINE', ch_traffy:'Traffy Fondue', ch_pantip:'Pantip', ch_twitter:'X (Twitter)', ch_facebook:'Facebook', ch_whatsapp:'WhatsApp',
  },
};

/* initial channel metric data */
function freshMetrics(seed){
  const big = seed==='voice';
  const ans = big? 1288 : Math.floor(Math.random()*12);
  const aban = big? 66 : Math.floor(Math.random()*3);
  const over = big? 147 : 0;
  const tot = ans+aban+over || 1;
  return {
    queue: big? 0 : Math.floor(Math.random()*4),
    inservice: big? 39 : Math.floor(Math.random()*3),
    outbound: big? 5 : Math.floor(Math.random()*2),
    answer: ans, abandon: aban, overflow: over,
    ansPct: ans/tot*100, abanPct: aban/tot*100, overPct: over/tot*100,
    avgWait: big? 24 : Math.floor(Math.random()*40),
    sla: big? 92 : 95+Math.floor(Math.random()*5),
  };
}

Object.assign(window, { I, ICON, CHANNELS, STATUSES, AGENTS, QUEUE_ITEMS, I18N, freshMetrics, STATUS_KEYS });
