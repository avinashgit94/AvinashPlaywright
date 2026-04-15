let word1='Automation'
let count=0
let word = word1.toLowerCase()
//console.log(word[0]);
 
for(i=0;i<word.length;i++)
{
  console.log(word[i]);
  if(word[i]=='a')
  {
    count=count+1
       
  }
  else if(word[i]=='e')
  {
    count=count+1
  }
  else if(word[i]=='i')
  {
    count=count+1
  }
  else if(word[i]=='o')
  {
    count=count+1
  }
  else if(word[i]=='u')
  {
    count=count+1
  }
 
}
console.log("========================================");
 
console.log(count);