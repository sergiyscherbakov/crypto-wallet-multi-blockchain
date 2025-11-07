// Оголошення константної рядкової змінної btcPrivateKey та присвоєння їй значення приватного ключа
const btcPrivateKey = "d5618333f08bc89caeecce397508f988147cb834acfe747cacde41dc7f516a7c";
 

/*

curl -X POST https://api.blockcypher.com/v1/btc/test3/addrs

{
    "private": "d5618333f08bc89caeecce397508f988147cb834acfe747cacde41dc7f516a7c",
    "public": "0369ee74a43ea838b433746833bd94c5e222cc5aa0c23c9349ed749b362646a404",
    "address": "tb1q00dkr92dyljwp4e547ukg25449a3598e4h407s",
    "wif": "cUjV9yS263NQ1qqFL1JtHNCjq8L6NNXZSjwXiv5cb29cVtyhukZW"
}
 */


// Об'єкт, що містить дані про гаманець Bitcoin
btcData = {
  network: null,
  userAddress: null,
  p2pkh: null,
  balance: null
};

// Функція для з'єднання з гаманцем Bitcoin
const btcBalance = document.getElementById('btcBalance');
const btcAccount = document.getElementById('btcAccount');
const btcSendToAddress = document.getElementById('btcSendTo');
const btcSendAmount = document.getElementById('btcSendAmount');
const btcSendFee = document.getElementById('btcSendFee');
const btcSendButton = document.getElementById('btcSendButton');
//const btcSendUserAddress = document.getElementById('btcSendUserAddress');

// Функція для приховування вмісту гаманця BTC
function hideBTC() {
  const btcWrapper = document.getElementById('btcWrapper');
  btcWrapper.style.display = 'none';
}

const connectBTC = async () => {
 //заміни в main на bitcoinjs.networks
  const network = bitcoinjs.networks.testnet;
 // const network = bitcoinjs.networks.bitcoin;

  btcData.network = network;
  btcData.keyPair = bitcoinjs.ECPair.fromPrivateKey(bitcoinjs.Buffer.from(btcPrivateKey, 'hex'), { network: btcData.network });
  //замінити на p2wpkh
  //btcData.p2pkh = bitcoinjs.payments.p2pkh({ pubkey: btcData.keyPair.publicKey, network: btcData.network });
  btcData.p2wpkh = bitcoinjs.payments.p2wpkh({ pubkey: btcData.keyPair.publicKey, network: btcData.network });
  btcData.userAddress = btcData.p2wpkh.address;
  btcAccount.textContent = btcData.userAddress;

  try {

     const response = await fetch(`https://api.blockcypher.com/v1/btc/test3/addrs/${btcData.userAddress}/balance`);
     // const response = await fetch(`https://api.blockcypher.com/v1/btc/main/addrs/${btcData.userAddress}/balance`);

      const data = await response.json();
    const balance = data.final_balance;
    btcData.balance = balance;
    btcBalance.textContent = ethers.utils.formatUnits(balance, 8);
  } catch(e) {
    // Обробка помилки, якщо потрібно
  }

  changeSwitcherState('BTC');
  const connectButton = document.getElementById('connectButton');
  const connectBTCButton = document.getElementById('connectBTCButton');
  connectButton.style.display = 'none';
  connectBTCButton.style.display = 'none';
  //console.log('BTC Connected');
}

// Додавання обробника подій для кнопки "BTC"
document.addEventListener('DOMContentLoaded', async (event) => {
  const btcWalletButton = document.getElementById('btcWalletButton');
  const connectBTCButton = document.getElementById('connectBTCButton');

  btcWalletButton.addEventListener('click', connectBTC);
  connectBTCButton.addEventListener('click', connectBTC);
});

// Функція для зміни стану гаманця
function changeSwitcherState(newState) {
  const ethWrapper = document.getElementById('ethWrapper');
  const erc20Wrapper = document.getElementById('erc20Wrapper');
  const btcWrapper = document.getElementById('btcWrapper');
  const ethWalletButton = document.getElementById('ethWalletButton');
  const erc20WalletButton = document.getElementById('erc20WalletButton');
  const btcWalletButton = document.getElementById('btcWalletButton');

  if (newState === 'ETH') {
    hideBTC();
    ethWrapper.style.display = 'block';
    ethWalletButton.classList.add('active');

    erc20Wrapper.style.display = 'none';
    erc20WalletButton.classList.remove('active');

    btcWrapper.style.display = 'none';
    btcWalletButton.classList.remove('active');
  }

  else if (newState === 'ERC20') {
    hideBTC();
    ethWrapper.style.display = 'none';
    ethWalletButton.classList.remove('active');

    erc20Wrapper.style.display = 'block';
    erc20WalletButton.classList.add('active');

    btcWrapper.style.display = 'none';
    btcWalletButton.classList.remove('active');
  }

  else if (newState === 'BTC') {
    ethWrapper.style.display = 'none';
    ethWalletButton.classList.remove('active');

    erc20Wrapper.style.display = 'none';
    erc20WalletButton.classList.remove('active');

    btcWrapper.style.display = 'block';
    btcWalletButton.classList.add('active');
  }
}
