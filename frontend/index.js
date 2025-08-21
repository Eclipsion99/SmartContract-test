let contractAddress = '0xe3C49D3C8d5bf6c0c95d0Ef4f495540e0a485D69';
let contractABI = abi;

var web3;
var accounts;
var myContract;

document.getElementById("connect").onclick = async () => {
    if (window.ethereum) {
        web3 = new Web3(window.ethereum);
        accounts = await window.ethereum.request({ method: 'eth_requestAccounts' });
        myContract = new web3.eth.Contract(contractABI, contractAddress);
        document.getElementById("status").textContent = `Connected: ${accounts[0]}`;
        updateNum();
    }
}

document.getElementById("add").onclick = async () => {
    await myContract.methods.add().send( {from : accounts[0]} );
    updateNum();
}
async function updateNum() {
    let num = await myContract.methods.num().call();
    document.getElementById('num').textContent = num;
}