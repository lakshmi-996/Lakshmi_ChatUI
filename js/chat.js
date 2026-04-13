function addMessage(text, sender) {
    let msg = `<div class="message ${sender}">${text}</div>`;
    $(".messages").append(msg);
    scrollToBottom();
}

function scrollToBottom() {
    $(".messages").scrollTop($(".messages")[0].scrollHeight);
}

let responses = [
    "AI stands for Artificial Intelligence.",
    "It helps machines think like humans.",
    "AI is used in apps like ChatGPT, Alexa, etc.",
    "That's a great question!"
];

/* Typing animation */
function typeMessage(text) {
    let i = 0;
    let msgDiv = $(`<div class="message bot"></div>`);
    $(".messages").append(msgDiv);

    let interval = setInterval(() => {
        if (i < text.length) {
            msgDiv.append(text.charAt(i));
            i++;
            scrollToBottom();
        } else {
            clearInterval(interval);
        }
    }, 30);
}

/* Send message */
function sendMessage() {
    let input = $("#messageInput").val().trim();
    if (input === "") return;

    addMessage(input, "user");
    $("#messageInput").val("");
    $(".welcome").hide();

    $(".typing").removeClass("d-none");

    setTimeout(() => {
        $(".typing").addClass("d-none");

        let reply = responses[Math.floor(Math.random() * responses.length)];
        typeMessage(reply);

    }, 1500);
}

/* Click send */
$("#sendBtn").click(sendMessage);

/* Enter key */
$("#messageInput").on("keypress", function (e) {
    if (e.which == 13 && !e.shiftKey) {
        e.preventDefault();
        sendMessage();
    }
});

/* Enable button + auto resize */
$("#messageInput").on("input", function () {
    let val = $(this).val().trim();
    $("#sendBtn").prop("disabled", val === "");

    this.style.height = "auto";
    this.style.height = this.scrollHeight + "px";
});

/* Suggestions */
$(".suggestion").click(function () {
    $("#messageInput").val($(this).text());
    $("#sendBtn").prop("disabled", false);
});

/* Dark mode */
$("#toggleTheme").click(function () {
    $("body").toggleClass("dark");
});

/* New chat */
$("#newChat").click(function () {
    $(".messages").empty();
    $(".welcome").show();
});

/* Export chat */
$("#exportChat").click(function () {
    let text = $(".messages").text();
    let blob = new Blob([text], { type: "text/plain" });

    let a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = "chat.txt";
    a.click();
});