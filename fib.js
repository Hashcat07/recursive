
// Fibonacci Without Recusion

function fibs(num){
    let arr=[]
    if(num==0)
        return arr=[0]
    if(num==1){
        arr=[0,1]
        return arr
    }
    else{
        arr=[0,1]
        for(i=2;i<=num;i++){
            arr.push(arr[i-1]+arr[i-2])
    }
    return arr
}
}

// Fibonacci Using Recursive 
function fibRec(num){
    if(num===0)
        return arr=[0]
    if(num===1){
        return arr=[0,1]
    }
    else{
        let seq=fibRec(num-1)
        seq.push(seq[seq.length-1]+seq[seq.length-2])
        return seq
    }
}
