import logo from '../assets/images/logo.png'
import video_banner from '../assets/images/video_banner.mp4'
import hand from '../assets/images/hand.png'

import people from '../assets/images/people.png'
import people_removal from '../assets/images/people_removal.jpg'

import dog from '../assets/images/dog.png'
import dog_removal from '../assets/images/dog_removal.png'

import object from '../assets/images/object.png'
import object_removal from '../assets/images/object_removal.jpg'

import car from '../assets/images/car.png'
import car_removal from '../assets/images/car_removal.jpg'

import bag from '../assets/images/bag.png'
import bag_removal from '../assets/images/bag_removal.jpeg'



export const assets={
    logo,
    video_banner,
    hand

}
export const categories = [
    "Products",
    "People",
    "Animal",
    "Car",
    "Graphics"
];

export const images = {
    People: {
        original: people,
        removal: people_removal
    },
    Products: {
        original: bag,
        removal: bag_removal
    },
    Animal: {
        original: dog,
        removal: dog_removal
    },
    Car: {
        original: car,
        removal: car_removal
    },
    Graphics: {
        original: object,
        removal: object_removal
    }
};




export const plans = [
  {
    id: "basic",
    name: "Basic Package",
    price: 499,
    credits: 100,
    description: "Ideal for individuals exploring our platform.",
    features: [
      "Access to basic tools",
      "Email support",
      "Instant activation"
    ],
    popular: false
  },
  {
    id: "premium",
    name: "Premium Package",
    price: 899,
    credits: 250,
    description: "Perfect for small teams and freelancers.",
    features: [
      "All Basic features",
      "Priority support",
      "Advanced analytics"
    ],
    popular: true
  },
  {
    id: "ultimate",
    name: "Ultimate Package",
    price: 1499,
    credits: 1000,
    description: "Best suited for growing businesses and enterprises.",
    features: [
      "All Premium features",
      "Dedicated account manager",
      "Custom integrations"
    ],
    popular: false
  }
];

export const testimonials = [
  {
    id: 1,
    quote: "This platform has completely transformed the way we handle our workflow. It's fast, reliable, and incredibly intuitive.",
    author: "Sophia Raymond",
    handle: "@sophiaray",
    avatar: "https://randomuser.me/api/portraits/women/65.jpg",
    role: "Product Designer"
  },
  {
    id: 2,
    quote: "Switching to this service was one of the best decisions we've made. The support team is top-notch!",
    author: "David Kim",
    handle: "@davidk_dev",
    avatar: "https://randomuser.me/api/portraits/men/44.jpg",
    role: "Software Engineer"
  },
  {
    id: 3,
    quote: "A game-changer for our business operations. The automation alone saved us dozens of hours per week.",
    author: "Lena Moore",
    handle: "@lenamoore",
    avatar: "https://randomuser.me/api/portraits/women/55.jpg",
    role: "Operations Lead"
  }
];
