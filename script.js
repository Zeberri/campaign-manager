const addCampaignBtn = document.getElementById('addCampaignBtn');
const addCampaignLink = document.getElementById('addCampaignLink');
const campaignModal = document.getElementById('campaignModal');
const cancelBtn = document.getElementById('cancelBtn');
const saveBtn = document.getElementById('saveBtn');
const campaignTable = document.getElementById('campaignTable');
const tbody = campaignTable.querySelector('tbody');
const emptyState = document.getElementById('emptyState');


addCampaignBtn.onclick = () => campaignModal.style.display = 'flex';
addCampaignLink.onclick = (e) => { 
  e.preventDefault(); 
  campaignModal.style.display = 'flex'; 
};


cancelBtn.onclick = () => campaignModal.style.display = 'none';

// Save campaign
saveBtn.onclick = () => {
  const name = document.getElementById('campaignName').value;
  const type = document.getElementById('campaignType').value;
  const startDate = document.getElementById('startDate').value;
  const endDate = document.getElementById('endDate').value;
  const state = document.getElementById('state').value;
  const lga = document.getElementById('lga').value;
  const ward = document.getElementById('ward').value;

  if(name && type){
    const row = document.createElement('tr');
    // Random status just for demo
    const statuses = ['Ongoing','Completed','Failed'];
    const status = statuses[Math.floor(Math.random()*statuses.length)];
    row.innerHTML = `
      <td>${name}</td>
      <td>${type}</td>
      <td>${startDate}</td>
      <td>${endDate}</td>
      <td>${state}</td>
      <td>${lga}</td>
      <td>${ward}</td>
      <td class="status ${status.toLowerCase()}">${status}</td>
    `;
    tbody.appendChild(row);

    emptyState.style.display = 'none';
    campaignTable.style.display = 'table';
    campaignModal.style.display = 'none';

    // Reset form
    document.getElementById('campaignName').value = '';
    document.getElementById('startDate').value = '';
    document.getElementById('endDate').value = '';
  }
};


window.onclick = (e) => {
  if(e.target === campaignModal){
    campaignModal.style.display = 'none';
  }
};
