let materias = [];
let tarefas = [];

const dashboard = () => {
    let dashboard = document.getElementById('dashboard');

    dashboard.classList.toggle('active');
}

const adicionar = () => {
    let inputMateria = document.getElementById('materias_');
    let add_materia = inputMateria.value.trim()


    if(add_materia === ""){
        alert('Preencha todos os campos');
        return
    }else {
        materias.push(add_materia);
        atualizar();
        inputMateria.value = "";
        inputMateria.focus();
    }
}

const adicionar_tar = () => {
    let inputTarefa = document.getElementById('tarefas_')
    let add_tarefa = inputTarefa.value.trim()

    if(add_tarefa === ""){
        alert("preencha todos os campos")
    }else {
        let def_mat = window.prompt("Qual a Matéria da tarefa")
        tarefas.push({
            Nome: add_tarefa,
            Materia: def_mat,
            Status: false
        })
        atualizar()
        inputTarefa.value = ""
        inputTarefa.focus()
    }
}

const atualizar = () => {
    let tbody = document.getElementById('tbody')
    let thead = document.getElementById('thead')
    let quant_mat = document.getElementById('mat_quant')
    let quant_pend = document.getElementById('quant_pend')
    let quant_con = document.getElementById('quant_con')

    let concluidas = tarefas.filter(tarefa => tarefa.Status === true).length;
    let Pendentes = tarefas.filter(tarefa => tarefa.Status === false).length;
    
    quant_pend.textContent = ""
    quant_con.textContent = ""
    quant_mat.textContent = ""
    tbody.innerHTML = ""
    thead.innerHTML = ""

    quant_mat.textContent = `${materias.length}`
    quant_con.textContent = `${concluidas}`
    quant_pend.textContent = `${Pendentes}`
  
    
    if(tarefas.length >= 1){
        thead.innerHTML = `
        <tr>
            <th>Nome da Tarefa</th>
            <th>Matéria</th>
            <th>Status</th>
            <th>Concluir/Remmover</th>
        </tr>`

    tarefas.forEach((tarefa, index) => {
        let texto = tarefa.Status ? 'style="text-decoration: line-through;"' : '' 
        let botao = tarefa.Status ? 'Desconcluir' : 'Concluir'
        let status = tarefa.Status ? 'Concluída' : 'Pendente'

        tbody.innerHTML += `
            <tr>
                <td ${texto}>${tarefa.Nome}</td>
                <td>${tarefa.Materia}</td>
                <td>${status}</td>
                <td>
                    <button id="add" onclick="concluir(${index})">${botao}</button>
                    <button id="rem" onclick="remover_tar(${index})">Remover</button>
                </td>
            </tr>
        `
        })
    }    
    
}

const mostrar = () => {
    let window = document.getElementById('window')
    let lista = document.getElementById('lista')

    lista.innerHTML = ""

    if(materias.length === 0){
        lista.innerHTML = `<p>Nenhuma matéria cadastrada</p>`
    }else {
        materias.forEach((materia, index) => {
            lista.innerHTML +=  
            `<div class="botoes">
                <p class="p">${materia}</p>
                <button onclick="remover(${index})" id="rem">Remover</button>
            </div>`
        })
    }

    window.showModal()
}

const fechar = () => {
    let window = document.getElementById('window')

    window.close()
}

const remover_tar = (index) => {
    tarefas.splice(index, 1);
    atualizar()
}

const concluir = (index) => {
    tarefas[index].Status = !tarefas[index].Status
    atualizar()
}

const remover = (index) => {
    let Materia_rem = materias[index]

    materias.splice(index, 1)

    tarefas = tarefas.filter(tarefa => tarefa.Materia !== Materia_rem)

    mostrar()
    atualizar()
}