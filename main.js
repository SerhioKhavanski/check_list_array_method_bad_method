let productsName = []
let productsCount = []
let productsPrice = []
let totalCounts = []

function getTitle(className,text,level = 'h2'){
    const title = document.createElement(level)
    title.setAttribute('class', className)
    title.textContent = text
    return title
}

function getBox (className){
    const box = document.createElement('div')
    box.setAttribute('class',className)
    return box
}

function getSpan(text,className){
    const span = document.createElement('span')
    span.textContent = text
    span.setAttribute('class', className)
    return span
}

function getText(text, className){
    const p = document.createElement('p')
    p.setAttribute('class', className)
    p.textContent = text
    return p
}

function getInputField(classNameField, labelText, idInp, input, textSpan,classNameSpan,errorId){
    const field = getBox(classNameField)
    const label = document.createElement('label')
    const errorSpan = getSpan(textSpan,classNameSpan)
    label.textContent = labelText
    label.setAttribute('for',idInp)
    errorSpan.setAttribute('id',errorId)
    field.append(label,input,errorSpan)
    field.errorSpan = errorSpan
    return field
}

function getInp(type, placeholder, className, id, errorId, requirement = true, maxLenth = false,maxlenth = 0, minLenth = false,minlenth = 0, max = false, maxcount = 0, min = false, mincount = 0 ){
    const input = document.createElement('input')
    input.setAttribute('type', type)
    input.setAttribute('placeholder', placeholder)
    input.setAttribute('class', 'input')
    input.classList.add(className)
    input.setAttribute('id', id)
    input.setAttribute('aria-describedby',errorId)
    if (requirement) {
        input.setAttribute('required', '')
    }
    if(maxLenth){
        input.setAttribute('maxLenth', maxlenth)
    }
    if(minLenth){
        input.setAttribute('minLenth', minlenth)
    }
    if(max){
        input.setAttribute('max', maxcount)
    }
    if(min){
        input.setAttribute('min', mincount)
    }

    return input
}
function getBtn(className, text, type = 'button'){
    const btn = document.createElement('button')
    btn.setAttribute('class', 'btn')
    btn.classList.add(className)
    btn.textContent = text
    btn.setAttribute('type', type)
    return btn
}

function getForm(className, action){
    const form = document.createElement('form')
    form.setAttribute('class', className)
    form.setAttribute('action', action)
    return form
}

function getList(className){
    const ul = document.createElement('ul')
    ul.setAttribute('class', className)
    return ul
}

function getItem(classNameLi,classNameCounter,i,classNameBox,classNameSpan,classNameText,productName, productCount, productPrice,total){
    const li = document.createElement('li')
    li.setAttribute('class', classNameLi)
    const counter = getText(i+1,classNameCounter)

    const nameBox = getBox(classNameBox)
    const nameSpan = getSpan('Название', classNameSpan)
    const name = getText(productName, classNameText )
    
    const countBox = getBox(classNameBox)
    const countSpan = getSpan('Кол-во',classNameSpan)
    const count = getText(productCount,classNameText)

    const priceBox = getBox(classNameBox)
    const priceSpan = getSpan('Цена',classNameSpan)
    const price = getText(productPrice, classNameText)

    const summBox = getBox(classNameBox)
    const summSpan = getSpan('Общая цена',classNameSpan)
    const summ = getText( total, classNameText)

    const buttonsBox = getBox(classNameBox)

    const editBtn = getBtn('checkList__editBtn','Изменить')
    editBtn.addEventListener('click', ()=>{
        productsName[i] = prompt('Введите новое название продукта')
        productsCount[i] = Number(prompt('Введите новое кол-во продукта'))
        productsPrice[i] = Number(prompt('Введите новую цену прордукта'))
        render(productsName,productsCount,productsPrice,totalCounts)
    })
    const deleteBtn = getBtn('checkList__deleteBtn','Удалтить')
    deleteBtn.addEventListener('click', ()=>{
        productsName.splice(i,1)
        productsCount.splice(i,1)
        productsPrice.splice(i,1)
        totalCounts.splice(i,1)
        render(productsName,productsCount,productsPrice,totalCounts)
    })

    nameBox.append(nameSpan,name)
    countBox.append(countSpan,count)
    priceBox.append(priceSpan,price)
    summBox.append(summSpan,summ)
    buttonsBox.append(editBtn,deleteBtn)
    li.append(
        counter,
        nameBox,
        countBox,
        priceBox,
        summBox,
        buttonsBox
    )  
    return li  
}



const checkList = getBox('checkList')
const container = getBox('container')
const title = getTitle('checkList__title', 'Чек покупок', 'h1')
const productForm = getForm('checkList__productForm', '')
const productList = getList('checkList__productList')

const productName = getInp('text', 'Название товара', 'checkList__inp', 'productName', 'wrong__product', true, true, 40, true, 3, )
const productCount = getInp('number', 'Количество товара', 'checkList__inp', 'productCount', 'wrong__count', true, false, 0, false, 0, true, 999, true, 1)
const productPrice = getInp('number', 'Цена товара', 'checkList__inp', 'productPrice', 'wrong__price', true, false, 0, false, 0,true,999999,true, 0.01)

const productField = getInputField('checkList__field', 'Введите название', 'productName', productName, 'некорректное название','checkList__erorr','wrong__product')
const countField = getInputField('checkList__field', 'Введите количество', 'productCount', productCount, 'некорректное количество','checkList__erorr','wrong__count')
const priceField = getInputField('checkList__field', 'Введите цену', 'productPrice', productPrice, 'некорректная цена','checkList__erorr','wrong__price')

const addBtn = getBtn('checkList__btn', 'Добавить')

const totalText = getText('Итоговая стоимость:', 'checkList__total')

function checkErrorStr(input){
    let value = input.value
    let current = value.trim()
    if (current.length<3){
        return{
            flag: true,
            text: "Должно быть более 2 символов"
        }
    }
    if(!/^[a-zа-яё]([a-zа-яё]|[' -][a-zа-яё])*$/i.test(current)){
        return{
            flag: true,
            text: "Недопустимые символы"
        }
    }
    return{
        flag: false,
        text: "Подходит"
    }
}

function checkErrorNumber(input){
    let value = input.value
    let current = value.trim()
    let number = Number(current)

    if(current.length<1){
        return{
            flag: true,
            text: "Не может быть пустым"
        }
    }

    if(Number.isNaN(number)){
        return{
            flag: true,
            text: "Введено не число"
        }
    }
    if(number<0){
        return{
            flag: true,
            text: "Не может быть отрицательным"
        }
    }
    return{
        flag: false,
        text: "Подходит"
    }
}
function getAllTotal(total){
    let summ = 0
    for (let i = 0; i < total.length; i++) {
        summ = summ+total[i]
    }
    return summ
}

function render(products, count, price, total){
    productList.innerHTML = ""
    totalText.innerHTML = ""
    let totalPrice = getAllTotal(totalCounts)

    for (let i = 0; i < productsName.length; i++) {
        const item = getItem('checkList__item','checkList__counter', i, 'checkList__box','checkList__span', 'checkList__text',products[i],count[i],price[i],total[i])
        productList.append(item)
    }
    const totalPriceSpan = getSpan(totalPrice, 'checkList__totalPrice') 
    totalText.append('Итоговая стоимость:',totalPriceSpan)
}

function inputAction(input,field, checkError){
    input.addEventListener('blur',()=>{
        getError(input,field, checkError)
    });
}

function getError(input,field, checkError){
    const{flag, text} = checkError(input) 
    if(flag){
        field.classList.add('error')
        field.classList.remove('pass')
        field.errorSpan.textContent = text
        return true
    }
    else{
        field.classList.add('pass')
        field.classList.remove('error')
        field.errorSpan.textContent = text
    }
    return false
}


productForm.append(productField,countField,priceField,addBtn)
container.append(title,productForm,productList,totalText)
checkList.append(container)
document.body.append(checkList)

inputAction(productName,productField,checkErrorStr)
inputAction(productCount,countField,checkErrorNumber)
inputAction(productPrice,priceField,checkErrorNumber)

addBtn.addEventListener('click', ()=>{
    let nameValue = productName.value
    let countValue = productCount.value
    let priceValue = productPrice.value

    let flag = false
    if(getError(productName,productField,checkErrorStr)){
        flag = true
    }
    if(getError(productCount,countField,checkErrorNumber)){
        flag = true
    }
    if(getError(productPrice,priceField,checkErrorNumber)){
        flag = true
    }

    if(!flag){
        productsName.push(nameValue)
        productsCount.push(countValue)
        productsPrice.push(priceValue)
        totalCounts.push(priceValue*countValue)

        render(productsName,productsCount,productsPrice,totalCounts)

        productName.value = ""
        productCount.value = ""
        productPrice.value = ""
        productField.classList.remove('pass')
        countField.classList.remove('pass')
        priceField.classList.remove('pass')
    }



})
render(productsName,productsCount,productsPrice,totalCounts)
