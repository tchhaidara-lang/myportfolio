let x = " ";

try {
  if (typeof x !== "number" || isNaN(x)) throw "Not is number";
  if (x <5) throw "Too Low";
  if (x >10) throw "Too high";
  console.log("Valid number: ", x);
}catch (err){
  console.log("Input is: ", err);
}
