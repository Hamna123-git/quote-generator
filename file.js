let quotes = [

    {
        Text:"Believe you can you're halfway there.",
        author:"Theodore Roosevelt"
    },
    {
        Text:"Believe in yourself.",
        author:"Norman Vaughan"
    },
    {
        Text:"Dream big and dare to fail.",
        author:"Mahatma Gandhi"

    },
    {
        Text:"The features depends on what you do today.",
        author:"Roy T. Beneet"
    },
    {
        Text:"Stay positive and work hard.",
        author:"Ralph Waldo Emerson"
    },
    {
    text: "Success is the sum of small efforts repeated day in and day out.",
    author: "Robert Collier"
},
{
    text: "Don't watch the clock; do what it does. Keep going.",
    author: "Sam Levenson"
},
{
    text: "Believe in yourself and all that you are.",
    author: "Christian D. Larson"
},
{
    text: "Opportunities don't happen. You create them.",
    author: "Chris Grosser"
},
{
    text: "The future depends on what you do today.",
    author: "Mahatma Gandhi"
}
];
let showQuote = document.getElementById("show_quote");
let authorName = document.getElementById("Author_name");
let quoteButton = document.getElementById("quote_button");


function display () {
    let randomIndex = Math.floor(Math.random() * quotes.length);
    showQuote.innerText = quotes[randomIndex].Text;
    authorName.innerText = quotes[randomIndex].author;
}

quoteButton.addEventListener("click",display);

display();
