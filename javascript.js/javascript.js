class EDCWebsite {
    constructor() {
        this.init();
    }

    init() {
        this.joinButton();
        this.formHandler();
    }

    joinButton() {
        const btn = document.getElementById("joinBtn");

        if (btn) {
            btn.addEventListener("click", () => {
                alert("Welcome to EDC 🚀");
            });
        }
    }

    formHandler() {
        const form = document.getElementById("homeForm");

        if (form) {
            form.addEventListener("submit", (e) => {
                e.preventDefault();

                let name = document.getElementById("homeName").value;

                if (name === "") {
                    alert("Fill details!");
                } else {
                    alert("Welcome " + name + " 🎉");
                }
            });
        }
    }
}

document.addEventListener("DOMContentLoaded", () => {
    new EDCWebsite();
});
