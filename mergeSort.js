function mergeSort(arr){   
    if(arr.length<=1){
        return arr
    }
 let mid=Math.floor(arr.length/2)
        let left = mergeSort(arr.slice(0,mid))
       let right= mergeSort(arr.slice(mid))
        return sort(left,right)

}
function sort(left,right){
    let i=0,j=0
    let c=[]
        while(i<left.length&&j<right.length){
        if(left[i]<right[j]){
            c.push(left[i])
            i++
        }
        else{
            c.push(right[j])
            j++
        }  
    }
        // while(i<right.length){
        //     c.push(right[i])
        //     i++}
        // while(j<left.length){
        //     c.push(left[j])
        //     j++
        // }
        return [...c,...left.slice(i),...right.slice(j)]
    }


console.log(mergeSort([1,44,2,3,77,8,0,2,11,3,55,7,4,2]))