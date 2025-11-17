
let qizlar = prompt("Введите имена ваших бывших девушек! (можно через запятую!):");


let qizlarsoni = [];
if (qizlar) {
    qizlarsoni = qizlar.split(" ");
}


if (confirm("Хотите сократить свой массив?")) {
    qizlarsoni.shift(); 
    alert(`Теперь Ваш массив состоит из ${qizlarsoni.length}`)
    console.log(qizlarsoni);
    
} else {
  alert('Ваш массив не изменился!')
  console.log(qizlarsoni);
  
}


alert(`Ваш массив  состоит из ${qizlarsoni.length} элементов:\n${qizlarsoni}`);
console.log(qizlar);
