# Multi-Currency Crypto Wallet

![JavaScript](https://img.shields.io/badge/JavaScript-ES6+-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black) ![HTML5](https://img.shields.io/badge/HTML5-5-E34F26?style=for-the-badge&logo=html5&logoColor=white) ![CSS3](https://img.shields.io/badge/CSS3-3-1572B6?style=for-the-badge&logo=css3&logoColor=white) ![Ethers.js](https://img.shields.io/badge/Ethers.js-5.2-2535A0?style=for-the-badge&logo=ethereum&logoColor=white) ![BitcoinJS](https://img.shields.io/badge/BitcoinJS-5.1.7-F7931A?style=for-the-badge&logo=bitcoin&logoColor=white)

## Автор

**Розробник:** Сергій Щербаков
**Email:** sergiyscherbakov@ukr.net
**Telegram:** @s_help_2010

### 💰 Підтримати розробку
Задонатити на каву USDT (BINANCE SMART CHAIN):
**`0xDFD0A23d2FEd7c1ab8A0F9A4a1F8386832B6f95A`**

---

A web-based cryptocurrency wallet application supporting Ethereum (ETH), ERC20 tokens, and Bitcoin (BTC) with a user-friendly interface for managing multiple blockchain protocols.

## Overview

This project implements a multi-currency crypto wallet that allows users to:
- Connect to MetaMask for Ethereum transactions
- View and send ETH
- Interact with ERC20 token contracts
- Manage Bitcoin testnet wallets
- Switch seamlessly between different cryptocurrency protocols

## Project Structure

```
.
├── ДЗ-30/                      # Main application directory
│   ├── Index.html              # Main HTML interface
│   ├── styles.css              # Styling and layout
│   ├── eth.js                  # Ethereum wallet logic
│   ├── erc20.js                # ERC20 token logic
│   ├── BTC.js                  # Bitcoin wallet logic
│   ├── SERToken.json           # ERC20 token ABI
│   ├── SendERC20.txt           # ERC20 implementation notes
│   ├── images/                 # UI background images
│   │   ├── img001.jpg
│   │   └── 1.jpg
│   └── .idea/                  # IDE configuration
├── Посилання.txt               # Assignment links and notes
├── *.jpg                       # Documentation screenshots
└── .gitignore                  # Git ignore rules
```

## Features

### 1. Ethereum (ETH) Wallet
- **MetaMask Integration**: Connect using MetaMask browser extension
- **Balance Display**: Real-time ETH balance in user's account
- **Send Transactions**: Transfer ETH to any Ethereum address
- **Network Support**: Works with Ethereum mainnet and testnets

### 2. ERC20 Token Support
- **Custom Token Support**: Pre-configured SER Token (0xab98f7439a8e57cec30cb36e5152316ce7ba3372)
- **Token Balance**: Display token balance with correct decimals
- **Token Transfers**: Send ERC20 tokens to other addresses
- **ABI Integration**: Dynamic ABI loading from JSON file

### 3. Bitcoin (BTC) Wallet
- **Testnet Support**: Uses Bitcoin testnet3
- **BlockCypher API**: Balance and transaction broadcasting via BlockCypher
- **Address Generation**: SegWit (P2WPKH) address support
- **Custom Fee Control**: Set transaction fees manually

## Technical Stack

### Frontend
- **HTML5**: Semantic markup with modern standards
- **CSS3**: Custom styling with background images and responsive design
- **Vanilla JavaScript**: No frameworks, pure ES6+ JavaScript

### Libraries & Dependencies
All libraries are loaded via CDN:
- **Ethers.js v5.2**: Ethereum interactions and wallet management
- **BitcoinJS-lib v5.1.7**: Bitcoin address generation and transaction signing

### APIs
- **MetaMask**: Web3 provider for Ethereum transactions
- **BlockCypher API**: Bitcoin testnet balance queries and transaction broadcasting

## Installation & Setup

### Prerequisites
- Modern web browser (Chrome, Firefox, Brave)
- MetaMask browser extension (for ETH/ERC20 features)
- Local web server or file:// protocol support

### Quick Start

1. **Clone the repository**:
```bash
git clone <repository-url>
cd 30
```

2. **Serve the application**:
You can use any local web server. Examples:

```bash
# Using Python 3
cd "ДЗ-30"
python -m http.server 8000

# Using Node.js http-server
npx http-server "ДЗ-30" -p 8000

# Using PHP
cd "ДЗ-30"
php -S localhost:8000
```

3. **Open in browser**:
Navigate to `http://localhost:8000/Index.html`

### Configuration

#### ERC20 Token Address
To change the ERC20 token, modify the address in both `index.js` and `erc20.js`:

```javascript
const ERC20Address = "0xab98f7439a8e57cec30cb36e5152316ce7ba3372";
```

Update `SERToken.json` with the new token's ABI.

#### Bitcoin Private Key
**WARNING**: The Bitcoin private key is hardcoded in `BTC.js`. For production use:

```javascript
// BTC.js - Line 2
const btcPrivateKey = "d5618333f08bc89caeecce397508f988147cb834acfe747cacde41dc7f516a7c";
```

**Security Notice**: Never commit real private keys to version control. Use environment variables or secure key management solutions.

## Usage Guide

### Connecting Wallets

#### Ethereum/ERC20:
1. Click "Connect Metamask" button
2. Approve the connection in MetaMask popup
3. Wallet selector buttons (ETH/ERC20/BTC) will appear

#### Bitcoin:
1. Click "Connect BTC" button
2. Bitcoin wallet loads automatically using hardcoded private key
3. Balance fetches from BlockCypher API

### Sending Transactions

#### ETH:
1. Switch to ETH wallet
2. Enter recipient address
3. Enter amount in ETH
4. Click "Send" button
5. Confirm transaction in MetaMask

#### ERC20:
1. Switch to ERC20 wallet
2. Enter recipient address
3. Enter token amount
4. Click "Send" button
5. Confirm transaction in MetaMask

#### BTC:
1. Switch to BTC wallet
2. Enter recipient address
3. Enter amount in BTC
4. Set transaction fee
5. Click "Send" button

## Code Architecture

### Module Structure

Each cryptocurrency type has its own JavaScript module:

#### eth.js
- Handles MetaMask connection
- Manages ETH transactions
- Provides utility functions for address validation and unit conversion
- Exposes global `ethData` object for cross-module access

#### erc20.js
- Loads ERC20 ABI from JSON
- Interacts with ERC20 smart contracts
- Handles token transfers with dynamic decimals
- Displays token name and balance

#### BTC.js
- Generates Bitcoin addresses from private keys
- Fetches balance from BlockCypher API
- Creates and signs Bitcoin transactions
- Manages wallet state switching

### Key Functions

#### Common Utilities (eth.js, erc20.js)
```javascript
getCurrentAddress()      // Returns current user address
getCurrentBalance()      // Fetches current balance
sendCurrency()          // Sends transaction
validate()              // Validates address and amount
toDecimals()           // Converts to smallest unit
fromDecimals()         // Converts to readable format
```

#### Bitcoin Specific (BTC.js)
```javascript
connectBTC()           // Initializes Bitcoin wallet
changeSwitcherState()  // Switches between currency types
hideBTC()             // Hides Bitcoin UI elements
```

## API Integration

### BlockCypher API

**Endpoints Used**:
- Balance Query: `https://api.blockcypher.com/v1/btc/test3/addrs/{address}/balance`
- Address Generation: `POST https://api.blockcypher.com/v1/btc/test3/addrs`

**Rate Limits**: Free tier allows limited requests per second. Consider implementing caching or rate limiting.

### Ethereum JSON-RPC
All Ethereum interactions go through MetaMask's provider, which connects to Infura or similar RPC endpoint configured in MetaMask.

## Security Considerations

### Critical Issues

1. **Private Key Exposure**: Bitcoin private key is hardcoded in source code
   - **Solution**: Implement secure key storage or import functionality

2. **No Input Sanitization**: User inputs are not thoroughly validated
   - **Solution**: Add comprehensive input validation

3. **CORS Issues**: May occur when loading local files
   - **Solution**: Use proper web server, not file:// protocol

4. **No Transaction Fee Estimation**: Users must manually set fees
   - **Solution**: Integrate fee estimation APIs

### Best Practices

- Never commit private keys or sensitive data
- Use environment variables for API keys
- Implement proper error handling
- Add transaction confirmation dialogs
- Use HTTPS in production
- Implement rate limiting for API calls

## Testing

### Ethereum/ERC20 Testing
1. Use Sepolia or Goerli testnet
2. Get test ETH from faucets:
   - https://sepoliafaucet.com/
   - https://goerlifaucet.com/

### Bitcoin Testing
1. Use Bitcoin Testnet3
2. Get test BTC from faucets:
   - https://coinfaucet.eu/en/btc-testnet/
   - https://bitcoinfaucet.uo1.net/
   - https://tbtc.bitaps.com/

### Manual Testing Checklist
- [ ] MetaMask connection works
- [ ] ETH balance displays correctly
- [ ] ETH transaction sends successfully
- [ ] ERC20 token balance displays
- [ ] ERC20 transfer completes
- [ ] BTC balance fetches from API
- [ ] Wallet switching functions properly
- [ ] Error messages display appropriately

## Known Issues

1. **Bitcoin Send Functionality**: Not fully implemented in current version
2. **Network Switching**: Doesn't automatically detect MetaMask network changes
3. **Mobile Responsiveness**: UI not optimized for mobile devices
4. **Transaction History**: No history tracking implemented

## Future Improvements

### Short Term
- [ ] Implement Bitcoin send transaction functionality
- [ ] Add transaction history panel
- [ ] Improve error handling and user feedback
- [ ] Add loading states for async operations

### Long Term
- [ ] Support for additional cryptocurrencies (Litecoin, Dogecoin)
- [ ] QR code generation for addresses
- [ ] Transaction fee estimation
- [ ] Multi-language support
- [ ] Mobile-responsive design
- [ ] Hardware wallet integration (Ledger, Trezor)

## Development

### File Modifications

When modifying the codebase:

1. **Adding New Cryptocurrencies**:
   - Create new JS file (e.g., `ltc.js`)
   - Add wallet button in `Index.html`
   - Add wallet container section
   - Update `changeSwitcherState()` in relevant files

2. **Changing ERC20 Token**:
   - Update `ERC20Address` in `index.js` and `erc20.js`
   - Replace `SERToken.json` with new token ABI
   - Test token decimals and display

3. **Styling Changes**:
   - Modify `styles.css`
   - Update background images in `images/` folder

### Debugging

Enable verbose logging:
```javascript
// Add to any JS file
console.log("Debug info:", variable);
```

Check browser console for:
- MetaMask connection errors
- Transaction failures
- API response errors

## Resources

### Documentation
- [Ethers.js Documentation](https://docs.ethers.io/v5/)
- [BitcoinJS-lib Guide](https://github.com/bitcoinjs/bitcoinjs-lib)
- [BlockCypher API Docs](https://www.blockcypher.com/dev/)
- [ERC20 Token Standard](https://eips.ethereum.org/EIPS/eip-20)

### Faucets
- Bitcoin Testnet: https://coinfaucet.eu/en/btc-testnet/
- Ethereum Sepolia: https://sepoliafaucet.com/

### Block Explorers
- Bitcoin Testnet: https://live.blockcypher.com/btc-testnet/
- Ethereum Sepolia: https://sepolia.etherscan.io/

## Contributing

Contributions are welcome! Please follow these guidelines:

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request with detailed description

## License

This project is for educational purposes. Use at your own risk.

## Disclaimer

This software is provided for educational purposes only. Do not use with real funds on mainnet without proper security audits. The developers are not responsible for any loss of funds.

## Changelog

### Version 1.0.0
- Initial release
- Ethereum wallet with MetaMask integration
- ERC20 token support
- Bitcoin testnet wallet
- Basic send functionality for ETH and ERC20
