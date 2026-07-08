import Input from "../ui/Input";

function VehiculeForm() {
  return (
    <div
      className="fixed inset-0 z-200 flex items-center justify-center bg-[rgba(24,24,27,0.45)] backdrop-blur-[2px] p-5 opacity-0 pointer-events-none transition-opacity duration-250"
      id="overlay"
      onclick="closeOnOverlay(event)"
    >
      <div class="modal">
        <form id="formModal" onsubmit="return submitForm(event)">
          <div class="modal-header">
            <h2 id="modalTitle">Ajouter un véhicule</h2>
            <button type="button" class="close-btn" onclick="closeModal()">
              ✕
            </button>
          </div>
          <div class="form-grid">
            <Input
              label="Matricule"
              type="text"
              is_req={true}
              placeholder="00000 | A"
            />
            <Input
              label="Marque"
              type="text"
              is_req={true}
              placeholder="Ajouter une marque"
            />
            <Input
              label="Modèle"
              type="text"
              is_req={true}
              placeholder="Ajouter un modèle"
            />
            <Input label="Date d'affectation" type="date" is_req={true} />
            <Input
              label="Kilométrage"
              type="text"
              is_req={true}
              placeholder="0.00"
            />
            <Input
              label="Service"
              type="text"
              placeholder="Choisir un service"
            />
          </div>
          <div class="modal-actions">
            <button type="button" class="btn-cancel" onclick="closeModal()">
              Annuler
            </button>
            <button id="submitBtn" class="btn-submit" type="submit">
              Inscrire l'utilisateur
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default VehiculeForm;
