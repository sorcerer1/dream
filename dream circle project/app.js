// Wallet connect placeholder
const connectWalletBtn = document.getElementById("connectWallet");
connectWalletBtn?.addEventListener("click", () => {
  alert("Wallet connection not yet implemented. (Future: Web3 wallet connect here)");
});

// Verification form
const verifyForm = document.getElementById("verifyForm");
verifyForm?.addEventListener("submit", (e) => {
  e.preventDefault();
  alert("Verification submitted successfully. (Future: KYC integration)");
});

// Contribution form
const contributeForm = document.getElementById("contributeForm");
const rotationStatus = document.getElementById("rotationStatus");
contributeForm?.addEventListener("submit", (e) => {
  e.preventDefault();
  const amount = document.getElementById("amount").value;
  if (amount < 300) {
    alert("Minimum contribution is $300.");
    return;
  }
  rotationStatus.innerHTML = `<p>Thank you! You contributed $${amount}. You will be added to the rotation.</p>`;
});
// USDT Wallet Address
const USDT_WALLET = "0x120Ac064DA83BcDf7E3A738b6CD801a16d002121";

let poolTotal = 0;

// Handle Wallet Payments
document.getElementById("connectWallet").addEventListener("click", () => {
  alert("Send USDT to our wallet:\n" + USDT_WALLET);
});

// Handle Card Payments via Transak
document.getElementById("payWithCard").addEventListener("click", () => {
  const level = document.getElementById("level").value;

  const transak = new TransakSDK.default({
    apiKey: "YOUR_TRANSAK_API_KEY", // from transak.com
    environment: "STAGING", // switch to PRODUCTION when live
    walletAddress: USDT_WALLET,
    fiatCurrency: "USD",
    cryptoCurrency: "USDT",
    defaultCryptoAmount: level,
    productsAvailed: "BUY",
    themeColor: "2ECC71",
    exchangeScreenTitle: "Contribute to DreamCircle",
  });

  transak.init();
});

// Pool Progress Updates
document.getElementById("joinForm").addEventListener("submit", (e) => {
  e.preventDefault();
  const level = parseInt(document.getElementById("level").value);
  const dream = document.getElementById("dream").value;

  poolTotal += level;
  document.getElementById("poolTotal").innerText = `$${poolTotal}`;

  const percent = Math.min((poolTotal / 10000) * 100, 100);
  document.getElementById("poolProgress").style.width = percent + "%";

  alert(`✅ You pledged $${level} towards your dream: "${dream}"\n\nSend USDT to: ${USDT_WALLET}`);
});
