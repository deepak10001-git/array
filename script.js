
let NumberList = [1,2,3,4,35,6,7,8,9]

//finding sum of elements in the array

add(NumberList)

function add(num){
                    let total = 0;
                       for (let i =0; i< num.length; i++)
                       {total+=num[i]}

                    console.log("Sum of elements in the array :",num, "is = ",total)
}


//finding the maximum number in the array


let Maxn=0;
let i=0;
let MaxNumber = function () {

do {

      if (NumberList[i]>Maxn){
                  Maxn=NumberList[i]}
                  i++;
} while (i<NumberList.length)
console.log("Maximum number in the array is := ", Maxn);
return(Maxn);
}

MaxNumber();


//finding odd numbers

function odd(num){

        let result = "odd"

for (let i=0; i<num.length; i++)
{

        result = oddy(num[i])
        
        if (result != "odd")
        {
                num.splice(i,1)
        }

}

function oddy(checknum)
{
    if ( checknum % 2 !=0)
    {
        return("odd")
    }

}

console.log("The odd numbers from Array  is ",num.length, "Full list :",num)
}

odd(NumberList)