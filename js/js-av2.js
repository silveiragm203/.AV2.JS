class PlantaEstufa {
    #nome;
    #especie;
    #local;
    #cor;
    #quantidadeVasos;

    constructor() {
        this.#nome = "";
        this.#especie = "";
        this.#local = "";
        this.#cor = "";
        this.#quantidadeVasos = 0;
    }

    get nome() { return this.#nome; }
    get especie() { return this.#especie; }
    get local() { return this.#local; }
    get cor() { return this.#cor; }
    get quantidadeVasos() { return this.#quantidadeVasos; }

    cadastrar(nome, especie, local, cor, quantidadeVasos) {
        this.#nome = nome;
        this.#especie = especie;
        this.#local = local;
        this.#cor = cor;
        this.#quantidadeVasos = Number(quantidadeVasos);
        this.#gravar();
    }

    obterDados() {
        const dados = sessionStorage.getItem("planta");
        if (dados === null) {
            return false;
        }
        const obj = JSON.parse(dados);
        this.#nome = obj.nome;
        this.#especie = obj.especie;
        this.#local = obj.local;
        this.#cor = obj.cor;
        this.#quantidadeVasos = Number(obj.quantidadeVasos);
        return true;
    }

    plantarVasos(quantidade) {
        if (!this.obterDados()) {
            return { sucesso: false, mensagem: "Cadastre a planta antes de plantar vasos." };
        }
        const valor = Number(quantidade);
        if (quantidade === "" || isNaN(valor)) {
            return { sucesso: false, mensagem: "Informe uma quantidade numérica válida." };
        }
        if (valor <= 0) {
            return { sucesso: false, mensagem: "A quantidade deve ser maior que zero." };
        }

        this.#quantidadeVasos += valor;
        this.#gravar();
        return {
            sucesso: true,
            mensagem: `${valor} vaso(s) plantado(s) com sucesso! Total atual: ${this.#quantidadeVasos}.`
        };
    }

    doarVasos(quantidade) {
        if (!this.obterDados()) {
            return { sucesso: false, mensagem: "Cadastre a planta antes de doar vasos." };
        }
        const valor = Number(quantidade);
        if (quantidade === "" || isNaN(valor)) {
            return { sucesso: false, mensagem: "Informe uma quantidade numérica válida." };
        }
        if (valor <= 0) {
            return { sucesso: false, mensagem: "A quantidade deve ser maior que zero." };
        }
        if (valor > this.#quantidadeVasos) {
            return {
                sucesso: false,
                mensagem: `Não é possível doar ${valor} vaso(s): só existem ${this.#quantidadeVasos} em estoque.`
            };
        }

        this.#quantidadeVasos -= valor;
        this.#gravar();
        return {
            sucesso: true,
            mensagem: `${valor} vaso(s) doado(s) com sucesso! Total atual: ${this.#quantidadeVasos}.`
        };
    }

    #gravar() {
        sessionStorage.setItem("planta", JSON.stringify({
            nome: this.#nome,
            especie: this.#especie,
            local: this.#local,
            cor: this.#cor,
            quantidadeVasos: this.#quantidadeVasos
        }));
    }
}