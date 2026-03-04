const ADMIN_PASSWORD = "bayyyymasihgamonanjay";
const isAdmin = new URLSearchParams(window.location.search).get("admin") === ADMIN_PASSWORD;

let comments = JSON.parse(localStorage.getItem("anonComments")) || [];

function save(){
    localStorage.setItem("anonComments", JSON.stringify(comments));
}

function render(){
    const container = document.getElementById("comments");
    container.innerHTML = "";

    comments.forEach((c, index)=>{
        let div = document.createElement("div");
        div.className = "comment";

        let html = `<strong>anonim</strong><br>${c.text}<br><br>`;

        if(isAdmin){
            html += `
                <button onclick="toggleReplyForm(${index})">balas</button>
                <button onclick="deleteComment(${index})">hapus</button>
            `;
        }

        div.innerHTML = html;

        // replies
        c.replies.forEach(r=>{
            let rep = document.createElement("div");
            rep.className="reply";
            rep.innerHTML = "<strong>Fall.</strong><br>"+r;
            div.appendChild(rep);
        });

        // reply form placeholder
        if(isAdmin){
            let formDiv = document.createElement("div");
            formDiv.className = "reply-form";
            formDiv.id = "reply-form-"+index;
            div.appendChild(formDiv);
        }

        container.appendChild(div);
    });
}

function addComment(){
    const text = document.getElementById("message").value;
    if(text.trim() === "") return;

    comments.push({text:text, replies:[]});
    save();
    render();
    document.getElementById("message").value="";
}

function deleteComment(index){
    comments.splice(index,1);
    save();
    render();
}

function toggleReplyForm(index){
    const formDiv = document.getElementById("reply-form-"+index);

    if(formDiv.innerHTML !== ""){
        formDiv.innerHTML = "";
        return;
    }

    formDiv.innerHTML = `
        <textarea id="reply-input-${index}" placeholder="balas sebagai Fall...."></textarea>
        <button onclick="submitReply(${index})">kirim</button>
    `;
}

function submitReply(index){
    const input = document.getElementById("reply-input-"+index);
    const text = input.value.trim();
    if(text === "") return;

    comments[index].replies.push(text);
    save();
    render();
}

render();