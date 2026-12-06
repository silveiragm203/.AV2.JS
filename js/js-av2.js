class PlantaEstufa {
    #nome;
    #especie;
    #local;
    #cor;
    #quantidadeVasos;
    // ---------- Construtor ----------
    constructor() {
        this.#nome = "";
        this.#especie = "";
        this.#local = "";
        this.#cor = "";
        this.#quantidadeVasos = 0;
    }

    // ---------- Getters ----------
    get nome() { return this.#nome; }
    get especie() { return this.#especie; }
    get local() { return this.#local; }
    get cor() { return this.#cor; }
    get quantidadeVasos() { return this.#quantidadeVasos; }

    // ---------- Cadastro e consulta (sessionStorage) ----------

    cadastrar(nome, especie, local, cor, quantidadeVasos) {
        this.#nome = nome;
        this.#especie = especie;
        this.#local = local;
        this.#cor = cor;
        this.#quantidadeVasos = Number(quantidadeVasos);
        this.#gravar();
    }

    /** Carrega os dados do sessionStorage. Retorna false se não há planta cadastrada. */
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

    // ---------- Métodos públicos do atributo numérico ----------

    // Aumenta a quantidade de vasos. Retorna { sucesso, mensagem }. //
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

    /** Reduz a quantidade de vasos (sem ficar negativo). Retorna { sucesso, mensagem }. */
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

    // ---------- Apoio interno ----------

    /** Método privado: grava o objeto no sessionStorage. */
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