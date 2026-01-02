// Function to reverse a given string
function reverseString(ch) {
    let reversed = "";
    for (let i = ch.length - 1; i >= 0; i--) {
        reversed += ch[i];
    }
    return reversed;
}
//count number of characters in a string
function countCharacters(ch) {
    let longueur = 0;
    for (let i = 0; i < ch.length; i++) {
        longueur++;
    }
    return longueur;
}
//capitalize words in a string
function capitalizeWords(ch) {
    if (ch[0] >= 'a' && ch[0] <= 'z') {
        ch[0] = ch[0] - 32;
    }
    for (let i = 1; i < ch.length; i++) {
        if (ch[i - 1] == ' ' && ch[i] >= 'a' && ch[i] <= 'z') {
            ch[i] = ch[i] - 32;
        }
    }
    return ch;
}
// find max and min
function findMax(tab) {
    let max = tab[0];
    for (let i = 1; i < tab.length; i++) {
        if (tab[i] > max) {
            max = tab[i];
        }
    }
    return max;
}
function findMin(tab) {
    let min = tab[0];
    for (let i = 1; i < tab.length; i++) {
        if (tab[i] < min) {
            min = tab[i];
        }
    }
    return min;
}
//sum of array 
function sum(tab) {
    let somme = 0;
    for (let i = 0; i < tab.length; i++) {
        somme += tab[i];
    }
    return somme;
}
//filter array
function filter(tab,) {
    let tab1 = [];
    for (let i = 0; i < tab.length; i++) {
        if (tab[i] % 2 == 0) {
            tab1.push(tab[i]);
        }
    }
    return tab1;
}
//factorial
function factorial(n) {
    let fact = 1;
    for (let i = 1; i <= n; i++) {
        fact *= i;
    }
    return fact;
}
//nbr premier
function premier(n) {
    let test = true;
    if (n <= 1){
        test = false;
    }
    for (let i = 2; i <= n/2; i++) {
        if (n % i == 0) {
            test = false;
            break;
        }
    }
    return test;
}   
//fibonacci
function fibonacci(n) {
    let s1 = 0, s2 = 1, s;
    if (n == 0) return s1;
    if (n == 1) return s2;
    for (let i = 2; i < n; i++) {
        s = s1 + s2;
        s1 = s2;
        s2 = s;
    }
    return s;
}