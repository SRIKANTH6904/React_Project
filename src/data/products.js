import toteBag from '../assets/images/tote-bag.png';
import notebook from '../assets/images/notebook.png';
import tumbler from '../assets/images/tumbler.png';
import backpack from '../assets/images/backpack.png';
import mug from '../assets/images/mug.png';
import speaker from '../assets/images/speaker.png';

export const products = [
    {
        id: 1,
        name: 'Eco Tote Bag',
        price: '$12.00',
        category: 'Bags',
        description: 'Durable, eco-friendly tote bag made from 100% recycled materials. Perfect for conferences and trade shows.',
        image: toteBag,
        features: ['100% Recycled Cotton', 'Reinforced stitching', 'Large capacity', 'Machine washable']
    },
    {
        id: 2,
        name: 'Premium Notebook',
        price: '$18.00',
        category: 'Office',
        description: 'High-quality hardcover notebook with premium paper. Ideal for corporate gifts and employee onboarding kits.',
        image: notebook,
        features: ['Hardcover binding', '100gsm paper', 'Ribbon bookmark', 'Elastic closure']
    },
    {
        id: 3,
        name: 'Steel Tumbler',
        price: '$24.00',
        category: 'Drinkware',
        description: 'Double-wall vacuum insulated tumbler that keeps drinks hot for 6 hours or cold for 12 hours.',
        image: tumbler,
        features: ['Stainless steel', 'Vacuum insulation', 'Spill-proof lid', 'BPA free']
    },
    {
        id: 4,
        name: 'Tech Backpack',
        price: '$45.00',
        category: 'Bags',
        description: 'Modern backpack with laptop compartment and USB charging port. Great for tech-focused brands.',
        image: backpack,
        features: ['Laptop sleeve (15")', 'USB charging port', 'Water-resistant', 'Ergonomic straps']
    },
    {
        id: 5,
        name: 'Ceramic Mug',
        price: '$10.00',
        category: 'Drinkware',
        description: 'Classic ceramic mug with a matte finish. A timeless promotional item for any business.',
        image: mug,
        features: ['Microwave safe', 'Dishwasher safe', 'Matte finish', '12oz capacity']
    },
    {
        id: 6,
        name: 'Bluetooth Speaker',
        price: '$35.00',
        category: 'Tech',
        description: 'Compact portable speaker with excellent sound quality and custom branding area.',
        image: speaker,
        features: ['Bluetooth 5.0', '10h battery life', 'Built-in microphone', 'Waterproof IPX5']
    }
];
