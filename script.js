let transazioni = [];

const form = document.getElementById('form-transazione');
const listaTabella = document.getElementById('lista-transazioni');
const visualizzaSaldo = document.getElementById('totale-bilancio');
const visualizzaNumero = document.getElementById('numero-operazioni');
const filtroCat = document.getElementById('filtro-categoria');

// --- 1. FUNZIONE PER AGGIORNARE IL SALDO ---
function aggiornaRiepilogo() {
    let saldo = 0;
    transazioni.forEach(t => {
        if (t.tipo === "Entrata") {
            saldo += parseFloat(t.importo);
        } else {
            saldo -= parseFloat(t.importo);
        }
    });
    
    visualizzaSaldo.innerText = saldo.toFixed(2) + " €";
    visualizzaSaldo.className = saldo >= 0 ? "testo-entrata" : "testo-uscita";
    visualizzaNumero.innerText = transazioni.length;
}

// --- 2. FUNZIONE PER DISEGNARE LA LISTA (CON FILTRO) ---
function disegnaLista() {
    const categoriaScelta = filtroCat.value;
    listaTabella.innerHTML = "";

    transazioni.forEach((t, index) => {
        // Applichiamo il filtro: se la categoria non corrisponde (e non è "Tutte"), saltiamo questa riga
        if (categoriaScelta !== "Tutte" && t.categoria !== categoriaScelta) return;

        const riga = document.createElement('tr');
        const classeColore = t.tipo === "Entrata" ? "testo-entrata" : "testo-uscita";
        const segno = t.tipo === "Entrata" ? "+" : "-";

        riga.innerHTML = `
            <td>${t.data}</td>
            <td>${t.descrizione}</td>
            <td><span class="badge bg-secondary">${t.categoria}</span></td>
            <td class="${classeColore}">${segno} ${t.importo} €</td>
            <td>
                <button class="btn btn-warning btn-sm me-1" onclick="avviaModifica(${index})">Modifica</button>
                <button class="btn btn-danger btn-sm" onclick="eliminaTransazione(${index})">X</button>
            </td>
        `;
        listaTabella.appendChild(riga);
    });
}

// --- 3. GESTIONE SALVATAGGIO (NUOVO O MODIFICA) ---
form.addEventListener('submit', function(e) {
    e.preventDefault();

    const indexModifica = document.getElementById('edit-index').value;

    const datiTransazione = {
        tipo: document.getElementById('tipo').value,
        descrizione: document.getElementById('descrizione').value,
        importo: document.getElementById('importo').value,
        categoria: document.getElementById('categoria').value,
        data: document.getElementById('data').value
    };

    if (indexModifica === "-1") {
        // Aggiungiamo una nuova operazione
        transazioni.push(datiTransazione);
    } else {
        // Aggiorniamo quella esistente
        transazioni[indexModifica] = datiTransazione;
    }

    resetForm();
    disegnaLista();
    aggiornaRiepilogo();
});

// --- 4. FUNZIONI DI AZIONE (MODIFICA, ELIMINA, RESET) ---
function avviaModifica(index) {
    const t = transazioni[index];
    
    // Riempiamo il form con i dati attuali
    document.getElementById('tipo').value = t.tipo;
    document.getElementById('descrizione').value = t.descrizione;
    document.getElementById('importo').value = t.importo;
    document.getElementById('categoria').value = t.categoria;
    document.getElementById('data').value = t.data;
    
    // Cambiamo l'aspetto del form per far capire che stiamo modificando
    document.getElementById('edit-index').value = index;
    document.getElementById('form-title').innerText = "Modifica Operazione";
    document.getElementById('btn-salva').innerText = "Aggiorna";
    document.getElementById('btn-annulla').classList.remove('d-none');
}

function resetForm() {
    form.reset();
    document.getElementById('edit-index').value = "-1";
    document.getElementById('form-title').innerText = "Aggiungi Operazione";
    document.getElementById('btn-salva').innerText = "Salva";
    document.getElementById('btn-annulla').classList.add('d-none');
}

function eliminaTransazione(index) {
    if(confirm("Vuoi davvero eliminare questa voce?")) {
        transazioni.splice(index, 1);
        disegnaLista();
        aggiornaRiepilogo();
    }
}