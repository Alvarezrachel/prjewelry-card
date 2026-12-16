const $=s=>document.querySelector(s), all=s=>document.querySelectorAll(s)
const icons={
call:'M4 3h4l2 5-3 2q2 5 7 7l2-3 5 2v4q-1 3-7 1Q4 17 2 7q0-4 2-4Z',
text:'M21 11a9 9 0 0 1-13 8l-5 2 1-5a9 9 0 1 1 17-5ZM8 11h.1m3.9 0h.1m3.9 0h.1',
pin:'M20 10Q20 15 12 22 4 15 4 10a8 8 0 1 1 16 0M15 10a3 3 0 1 1-6 0 3 3 0 1 1 6 0',
mail:'M3 5h18v14H3zM3 6l9 7 9-7',
web:'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M2 12h20M12 2c-6 5-6 15 0 20 6-5 6-15 0-20',
save:'M14 7a4 4 0 1 1-8 0 4 4 0 1 1 8 0M2 21v-2q0-4 5-4h6q4 0 4 5v1m2-13v6m-3-3h6',
share:'M12 15V2m-4 4 4-4 4 4M7 10H4v11h16V10h-3',
star:'M12 2.5l2.9 6 6.6.9-4.8 4.6 1.2 6.5L12 17.4l-5.9 3.1 1.2-6.5L2.5 9.4l6.6-.9z',
instagram:'M7 2h10a5 5 0 0 1 5 5v10a5 5 0 0 1-5 5H7a5 5 0 0 1-5-5V7a5 5 0 0 1 5-5ZM16 12a4 4 0 1 1-8 0 4 4 0 1 1 8 0M17.5 6.5h.01',
tiktok:'M13 3v12.5a3.5 3.5 0 1 1-3.5-3.5M13 3q1 4 5.5 4.5',
whatsapp:'M21 11.5a8.5 8.5 0 0 1-12.6 7.4L3 20.5l1.6-5.2A8.5 8.5 0 1 1 21 11.5ZM9 8.2c-.3 0-.7.1-.9.5-.3.4-.9 1-.9 2.3s1 2.7 1.1 2.9c.1.2 1.9 3 4.6 4.1 2.3.9 2.7.7 3.2.7.5-.1 1.6-.7 1.9-1.3.2-.6.2-1.2.2-1.3-.1-.1-.3-.2-.6-.3l-2-1c-.3-.1-.5-.1-.7.1l-.9 1.1c-.2.2-.3.2-.6.1-.3-.1-1.2-.4-2.3-1.4-.8-.8-1.4-1.7-1.6-2-.2-.3 0-.5.1-.6l.5-.5c.1-.2.2-.3.3-.5.1-.2 0-.4 0-.5L9.8 8.6c-.2-.4-.4-.4-.6-.4Z',
}
all('[data-icon]').forEach(el=>el.insertAdjacentHTML('afterbegin','<svg aria-hidden="true" viewBox="0 0 24 24"><path d="'+icons[el.dataset.icon]+'"/></svg>'))
$('#share').onclick=async()=>{
const url='https://prjewelry.net/card/'
try{
if(navigator.share){await navigator.share({title:'PR Jewelry | Real Gold. Real Value.',url});return}
await navigator.clipboard.writeText(url)
$('#status').textContent='Business card link copied.'
}catch(e){if(e.name!=='AbortError')location.href='mailto:?subject=PR%20Jewelry&body='+encodeURIComponent(url)}
}
