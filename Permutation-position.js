/*
#Permutation position In this kata you will have to permutate through a string of lowercase letters, 
each permutation will start at a and you must calculate how many iterations it takes to reach the current permutation.

##examples
input: 'a'
result: 1

input: 'c'
result: 3

input: 'z'
result: 26

input: 'foo'
result: 3759

input: 'aba'
result: 27

input: 'abb'
result: 28
*/


// Solution

function permutationPosition(perm) {
  return perm.split('').reduce((p, c) => 26*p + (c.charCodeAt(0) - 97), 0) + 1;
}

// or

function permutationPosition(s) {
  let m = 1, p = 0;
  for (let c of s.split("").reverse()) {
    m += 26 ** p++ * (c.charCodeAt() - 97);
  }
  return m;
}