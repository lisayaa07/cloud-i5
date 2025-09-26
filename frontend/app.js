async function fetchImages(){
  const res = await fetch(`${API_BASE}/api/images`);
  if(!res.ok) throw new Error('Cannot load images');
  return await res.json();
}

function createCard(item, onClick){
  const div = document.createElement('div');
  div.className = 'card';
  div.innerHTML = `
    <img src="${item.img_url}" alt="img ${item.id}">
    <div class="cap">#${item.id}</div>
  `;
  div.addEventListener('click', () => onClick(item.id, item.img_url));
  return div;
}

async function fetchDescription(id){
  const res = await fetch(`${API_BASE}/api/images/${id}/description`);
  if(!res.ok) throw new Error('Cannot load description');
  return await res.json();
}

function showDetails(imgUrl, desc){
  document.getElementById('details').classList.remove('hidden');
  document.getElementById('detailImage').src = imgUrl;
  document.getElementById('detailTitle').textContent = 'เหตุผลที่ชอบภาพนี้';
  document.getElementById('detailDesc').textContent = desc;
}

(async () => {
  try{
    const list = await fetchImages();
    const grid = document.getElementById('grid');
    grid.innerHTML = '';
    list.forEach(item => grid.appendChild(createCard(item, async (id, imgUrl) => {
      const { description } = await fetchDescription(id);
      showDetails(imgUrl, description);
    })));
  }catch(e){
    console.error(e);
    document.getElementById('grid').innerHTML = `<p>โหลดข้อมูลไม่สำเร็จ</p>`;
  }
})();
