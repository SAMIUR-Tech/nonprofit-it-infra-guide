
// Demo in-memory data (resets on refresh)
window.DB = {
  users: [
    {upn:'jane.doe@nonprofit.org', name:'Jane Doe', groups:['NonProfit\Staff','SharePoint Users'], licensed:true},
    {upn:'john.smith@nonprofit.org', name:'John Smith', groups:['NonProfit\Staff'], licensed:false}
  ],
  groups: ['NonProfit\\Staff','NonProfit\\IT','NonProfit\\Finance','SharePoint Users','Teams Owners','Teams Members'],
  firewallRules: [
    {id:1, src:'10.0.0.0/24', dst:'0.0.0.0/0', proto:'TCP', port:'443', action:'ALLOW', note:'Outbound HTTPS'},
    {id:2, src:'10.0.5.0/24', dst:'10.0.1.10', proto:'TCP', port:'1433', action:'DENY', note:'Block DB from VLAN5'}
  ],
  posts: [
    {id:1, title:'Welcome Post', content:'This is a mock WordPress post used for demonstration.'}
  ],
  backups: []
};
