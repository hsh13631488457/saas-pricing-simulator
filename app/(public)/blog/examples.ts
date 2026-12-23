export const examples = {
  payout: {label:"Refunded $10 orders", min:0,max:100, initial:5, step:1,
    run:(n:number)=>[
      ["Sales after refunds",1000-10*n],["Net service fee",(1000-10*n)*0.15],
      ["Expected payout before other entries",(1000-10*n)*0.85]] as const},
  brazil:{label:"Brazil sales in USD",min:10,max:2000,initial:100,step:10,
    run:(n:number)=>[["Before withholding",n*.9*.85],["After 25% withholding",n*(.90*.85-.25)],["After 35% withholding",n*(.90*.85-.35)]] as const},
  gateway:{label:"Billable attempts for 800 captures",min:800,max:2000,initial:1000,step:10,
    run:(n:number)=>[["Total gateway fees",n*.10],["Cost of attempts without capture",(n-800)*.10],["Gateway cost per capture",n*.10/800]] as const},
  effective:{label:"Average ticket in USD",min:1,max:100,initial:10,step:1,
    run:(n:number)=>[["Fees on 500 payments",500*(n*.029+.30)],["Proceeds",500*(n*.971-.30)],["Effective fee (%)",2.9+30/n]] as const},
  dispute:{label:"Full principal recoveries out of 20 cases",min:0,max:20,initial:5,step:1,
    run:(n:number)=>[["Initial balance debit",700],["Principal returned",20*n],["Final loss against captured sales",700-20*n]] as const},
  acceptance:{label:"Quote B capture rate (%)",min:80,max:100,initial:91,step:.01,
    run:(n:number)=>[["Quote A proceeds",173600],["Quote B proceeds",1930*n-500],["B minus A",1930*n-174100]] as const},
};
