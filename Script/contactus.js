document.addEventListener("DOMContentLoaded", function () {
  const form = document.querySelector("form");
  const formContainer = document.querySelector(".rbox");
  const initialFormHTML = formContainer.innerHTML; 

  form.addEventListener("submit", function (event) {
    event.preventDefault();

    const email = form.querySelector("#email");
    const request = form.querySelector("#request");

    if (!email.value.trim() || !request.value.trim()) {
      alert("Please fill in all the required fields.");
      return;
    }

  formContainer.innerHTML = `
  <div style="
    display:flex;
    flex-direction:column;
    justify-content:center;
    align-items:center;
    text-align:center;
    border-radius:10px;
    padding:25px;
    height:400px;
    background:white;
    font-family:Verdana;
    color:#631d1d;
    margin:auto;
  ">
    <h3 style="margin-bottom:10px; color:#631d1d;">Thank You For Contacting Us!</h3>
    <p style="margin:5px; color:#631d1d;">We Will Contact You As Soon As Possible.</p>
    <p style="margin-top:15px;">
      <a href="#" id="send-again"
         style="color:#b08747; text-decoration:underline; cursor:pointer;">
         Click here to send another message
      </a>
    </p>
  </div>
`;

    const sendAgainLink = document.getElementById("send-again");
    sendAgainLink.addEventListener("click", function (e) {
      e.preventDefault();
      formContainer.innerHTML = initialFormHTML;

      document.dispatchEvent(new Event("DOMContentLoaded"));
    });
  });
});