import { ethers } from 'ethers';
import { loadStripe } from '@stripe/stripe-js';

/**
 * Web3 Payment Service - Crypto & Traditional Payments
 */
export class Web3PaymentService {
  constructor() {
    this.provider = null;
    this.signer = null;
    this.account = null;
    this.isConnected = false;
  }

  /**
   * Connect MetaMask Wallet
   */
  async connectWallet() {
    try {
      if (!window.ethereum) {
        throw new Error('MetaMask not installed! Please install MetaMask.');
      }

      // Request account access
      const accounts = await window.ethereum.request({
        method: 'eth_requestAccounts'
      });

      this.provider = new ethers.BrowserProvider(window.ethereum);
      this.signer = await this.provider.getSigner();
      this.account = accounts[0];
      this.isConnected = true;

      // Listen for account changes
      window.ethereum.on('accountsChanged', (accounts) => {
        this.account = accounts[0];
        window.location.reload();
      });

      // Listen for chain changes
      window.ethereum.on('chainChanged', () => {
        window.location.reload();
      });

      return {
        success: true,
        account: this.account,
        balance: await this.getBalance()
      };
    } catch (error) {
      console.error('Wallet connection error:', error);
      return {
        success: false,
        error: error.message
      };
    }
  }

  /**
   * Get wallet balance
   */
  async getBalance() {
    if (!this.provider || !this.account) return '0';

    try {
      const balance = await this.provider.getBalance(this.account);
      return ethers.formatEther(balance);
    } catch (error) {
      console.error('Balance fetch error:', error);
      return '0';
    }
  }

  /**
   * Get current network
   */
  async getNetwork() {
    if (!this.provider) return null;

    try {
      const network = await this.provider.getNetwork();
      return {
        name: network.name,
        chainId: Number(network.chainId)
      };
    } catch (error) {
      console.error('Network fetch error:', error);
      return null;
    }
  }

  /**
   * Send crypto payment (ETH)
   */
  async sendPayment(toAddress, amountInEth) {
    if (!this.signer) {
      throw new Error('Wallet not connected');
    }

    try {
      const tx = await this.signer.sendTransaction({
        to: toAddress,
        value: ethers.parseEther(amountInEth.toString())
      });

      console.log('Transaction sent:', tx.hash);
      
      // Wait for confirmation
      const receipt = await tx.wait();
      
      return {
        success: true,
        txHash: receipt.hash,
        blockNumber: receipt.blockNumber
      };
    } catch (error) {
      console.error('Payment error:', error);
      return {
        success: false,
        error: error.message
      };
    }
  }

  /**
   * Mint NFT Membership Badge
   */
  async mintNFTMembership(membershipTier) {
    if (!this.signer) {
      throw new Error('Wallet not connected');
    }

    try {
      // This would connect to your NFT smart contract
      const contractAddress = '0x...'; // Your NFT contract address
      const contractABI = [
        'function mint(address to, string memory tier) public returns (uint256)'
      ];

      const contract = new ethers.Contract(contractAddress, contractABI, this.signer);
      const tx = await contract.mint(this.account, membershipTier);
      
      const receipt = await tx.wait();

      return {
        success: true,
        tokenId: receipt.events[0].args.tokenId.toString(),
        txHash: receipt.hash
      };
    } catch (error) {
      console.error('NFT mint error:', error);
      return {
        success: false,
        error: error.message
      };
    }
  }

  /**
   * Verify NFT Membership
   */
  async verifyNFTMembership() {
    if (!this.account) return false;

    try {
      // Check if user owns membership NFT
      const contractAddress = '0x...';
      const contractABI = [
        'function balanceOf(address owner) public view returns (uint256)'
      ];

      const contract = new ethers.Contract(contractAddress, contractABI, this.provider);
      const balance = await contract.balanceOf(this.account);

      return balance > 0;
    } catch (error) {
      console.error('NFT verification error:', error);
      return false;
    }
  }

  /**
   * Disconnect wallet
   */
  disconnect() {
    this.provider = null;
    this.signer = null;
    this.account = null;
    this.isConnected = false;
  }
}

/**
 * Stripe Payment Service
 */
export class StripePaymentService {
  constructor() {
    this.stripe = null;
  }

  /**
   * Initialize Stripe
   */
  async initialize() {
    try {
      this.stripe = await loadStripe(import.meta.env.VITE_STRIPE_PUBLIC_KEY);
      return true;
    } catch (error) {
      console.error('Stripe initialization error:', error);
      return false;
    }
  }

  /**
   * Create payment intent
   */
  async createPaymentIntent(amount, currency = 'usd') {
    try {
      const response = await fetch(`${import.meta.env.VITE_API_URL}/api/payments/create-intent`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${localStorage.getItem('token')}`
        },
        body: JSON.stringify({ amount, currency })
      });

      const data = await response.json();
      return data;
    } catch (error) {
      console.error('Payment intent error:', error);
      return null;
    }
  }

  /**
   * Process card payment
   */
  async processPayment(clientSecret, cardElement) {
    if (!this.stripe) {
      throw new Error('Stripe not initialized');
    }

    try {
      const result = await this.stripe.confirmCardPayment(clientSecret, {
        payment_method: {
          card: cardElement
        }
      });

      if (result.error) {
        return {
          success: false,
          error: result.error.message
        };
      }

      return {
        success: true,
        paymentIntent: result.paymentIntent
      };
    } catch (error) {
      console.error('Payment processing error:', error);
      return {
        success: false,
        error: error.message
      };
    }
  }
}

/**
 * Payment Analytics
 */
export class PaymentAnalytics {
  /**
   * Track payment event
   */
  trackPayment(paymentData) {
    // Send to analytics
    console.log('Payment tracked:', paymentData);
    
    // You can integrate with Google Analytics, Mixpanel, etc.
    if (window.gtag) {
      window.gtag('event', 'purchase', {
        transaction_id: paymentData.txId,
        value: paymentData.amount,
        currency: paymentData.currency,
        items: [{
          item_name: paymentData.itemName,
          item_category: 'Membership'
        }]
      });
    }
  }

  /**
   * Track subscription
   */
  trackSubscription(subscriptionData) {
    console.log('Subscription tracked:', subscriptionData);
    
    if (window.gtag) {
      window.gtag('event', 'begin_checkout', {
        value: subscriptionData.amount,
        currency: 'usd'
      });
    }
  }
}

// Export instances
export const web3Payment = new Web3PaymentService();
export const stripePayment = new StripePaymentService();
export const paymentAnalytics = new PaymentAnalytics();

/**
 * Unified Payment Manager
 */
export class PaymentManager {
  constructor() {
    this.web3 = web3Payment;
    this.stripe = stripePayment;
    this.analytics = paymentAnalytics;
  }

  /**
   * Process membership payment (auto-detect method)
   */
  async processMembership(membershipData, paymentMethod = 'card') {
    try {
      let result;

      if (paymentMethod === 'crypto') {
        // Connect wallet if not connected
        if (!this.web3.isConnected) {
          const connection = await this.web3.connectWallet();
          if (!connection.success) {
            return connection;
          }
        }

        // Send payment
        result = await this.web3.sendPayment(
          membershipData.gymWalletAddress,
          membershipData.priceInEth
        );

        // Mint NFT badge
        if (result.success) {
          await this.web3.mintNFTMembership(membershipData.tier);
        }
      } else {
        // Traditional card payment
        if (!this.stripe.stripe) {
          await this.stripe.initialize();
        }

        const intent = await this.stripe.createPaymentIntent(
          membershipData.priceInCents
        );

        result = await this.stripe.processPayment(
          intent.clientSecret,
          membershipData.cardElement
        );
      }

      // Track payment
      if (result.success) {
        this.analytics.trackPayment({
          txId: result.txHash || result.paymentIntent?.id,
          amount: membershipData.price,
          currency: paymentMethod === 'crypto' ? 'ETH' : 'USD',
          itemName: `${membershipData.tier} Membership`,
          method: paymentMethod
        });
      }

      return result;
    } catch (error) {
      console.error('Payment processing error:', error);
      return {
        success: false,
        error: error.message
      };
    }
  }
}

export const paymentManager = new PaymentManager();
