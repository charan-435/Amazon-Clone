import { FormatCurrency } from "../script/utils/money.js";

const tests=[{val:100,string:"1.00"},{val:99,string:"0.99"},{val:1900,string:'19.00'},{val:1950,string:'19.50'},{val:1950.5,string:'19.51'},{val:478,string:'4.78'},{val:1900,string:'19.00'},{val:0,string:'0.00'},{val:2000.4,string:'20.00'}]

for(let i=0;i<tests.length;i++){

    if (FormatCurrency(tests[i].val)=== tests[i].string){
      console.log("passed");
    } else {
      console.log("failed");
    }
}
