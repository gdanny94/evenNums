function evenNumbers(array, number) {
  //given an arr of num & arr length
  // return new arr w/ last even nums from origianl array
  //must be in same order
  //([1, 2, 3, 4, 5, 6, 7, 8, 9], 3) => [4, 6, 8]
  //iterate through each num to determine even or odd
  //
  
  let theEvens = array.filter(x => x % 2 === 0).slice(-number)
  

  return theEvens
}

console.log(evenNumbers([1,2,3,4],2))//[2,4]