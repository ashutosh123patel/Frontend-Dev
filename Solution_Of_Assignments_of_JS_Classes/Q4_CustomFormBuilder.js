class FormBuilder {
    constructor(fields, target) {
        this.fields = fields;
        this.target = document.getElementById(target);
        this.render();
    }

    render() {
        let html = "";
        this.fields.forEach(f => {
            html += `<label>${f.label}</label>
                     <input type="${f.type}" id="${f.label.replace(/\s+/g, '')}"><br><br>`;
        });
        this.target.innerHTML = html;
    }

    getFormData() {
        const data = {};
        this.fields.forEach(f => {
            const id = f.label.replace(/\s+/g, '');
            data[f.label] = document.getElementById(id).value;
        });
        return data;
    }
}

const fields = [
    { type: "text", label: "Username" },
    { type: "email", label: "Email" },
    { type: "password", label: "Password" }
];

const form = new FormBuilder(fields, "formContainer");

document.getElementById("submitBtn").addEventListener("click", () => {
    console.log(form.getFormData());
});
