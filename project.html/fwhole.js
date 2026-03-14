

document.addEventListener("DOMContentLoaded", () => {

    // submain elements
    const menuButton = document.getElementById("hov");
    const sideBar = document.getElementById("sidebar");
    const closeSideBar = document.getElementById("close");
    const overlayDiv = document.getElementById("overlay");

    // sidebar buttons
    const sideBarSignUpButton = document.getElementById("sideBarButtonSign");

    // submain3 elements
    const submain3container = document.getElementById("submain3container");
    const readButton = document.getElementById("readmore");

    // SignUpBody elements
    const mainSignUp = document.getElementById("mainSignUp");
    const emailInput = document.getElementById("emailInp");
    const nameInput = document.getElementById("nameInp");
    const messageBoxSignUp = document.getElementById("messageBoxSignUp");
    const submitButtonSignUp = document.getElementById("submitButtonSignUp");
    const signInOptionButton = document.getElementById("optionSignIn");

    // SignUpBody -> SignInBody elements
    const mainSignIn = document.getElementById("mainSignIn");

    // ==================== ASYNC FUNCTION FOR ALL ==============

    async function asyncFunc(resolve) {
        await new Promise(resolve => { setTimeout(resolve, 1000) });
    }

    // ===================== MENU BAR LOGIC =====================

    if (menuButton && sideBar && overlayDiv) {
        menuButton.addEventListener("click", () => {
            sideBar.classList.toggle("active");
            overlayDiv.classList.toggle("active");
            document.body.classList.toggle("noScroll");
        });
    };

    // ===================== READ MORE LOGIC =====================

    let expand = true;
    if (readButton && submain3container) {
        readButton.addEventListener("click", () => {
            if (expand) {
                submain3container.style.height = submain3container.scrollHeight + "px";
                readButton.textContent = "Read Less";
            } else {
                submain3container.style.height = "220px";
                readButton.textContent = "Read More";
            }
            expand = !expand;
        });
    }

    // ===================== a SIGN UP BUTTON LINK ====================

    if (sideBarSignUpButton) {
        sideBarSignUpButton.addEventListener("click", (event) => {
            async function  aSignUp() {
                event.preventDefault();
                await asyncFunc();
                window.location.href = sideBarSignUpButton.href;
            }
            aSignUp();
        })
    }

    // ===================== SIGN UP BUTTON LOGIC =====================

    if (submitButtonSignUp && emailInput && nameInput && messageBoxSignUp) {
        submitButtonSignUp.addEventListener("click", () => {
            async function signIn() {
                await asyncFunc();
                const userEmail = emailInput.value.trim();
                const userName = nameInput.value.trim();

                if (userEmail && userName) {
                    messageBoxSignUp.textContent = `Account created as ${userName}`;
                    messageBoxSignUp.style.color = "green";
                } else {
                    messageBoxSignUp.textContent = "Please fill the form";
                    messageBoxSignUp.style.color = "red";
                }
            }
            signIn();
        });
    }

    if (signInOptionButton && mainSignIn && mainSignUp) {
        signInOptionButton.addEventListener("click", () => {
            async function returnSign() {
                await asyncFunc();
                mainSignIn.style.display = "flex";
                mainSignUp.style.display = "none";
            }
            returnSign()
        });

    };

});