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
        
    }
}

const atualizar = () => {
    let tbody = document.getElementById('tbody')

    tbody.innerHTML = "";

    materias.forEach((materia) => {
        tbody.innerHTML += `
            <tr>
                <td></td>
            </tr>
        `
    })
}