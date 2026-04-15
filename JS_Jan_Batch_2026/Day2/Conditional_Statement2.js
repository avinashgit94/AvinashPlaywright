let mark_10 = 75
let mark_12 = 79
let mark_grad = 87

if(mark_10 >= 75)
{
  if(mark_12>= 75)
  {
      if(mark_grad >= 80)
      {
        console.log("Eligible for interview");
      }
      else
      {
    console.log("Not eligible for interview due to less mark on gradutation");
      
      }
  }
 else
 {
    console.log("Not eligible for interview due to less mark on 12th");
    
    
 }

}
else
{
    console.log("Not eligible for interview due to less mark on 10th");
}