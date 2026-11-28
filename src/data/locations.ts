export interface DivisionData {
  name: string;
  districts: {
    name: string;
    upazilas: string[];
  }[];
}

export const BANGLADESH_LOCATIONS: DivisionData[] = [
  {
    name: 'Dhaka',
    districts: [
      {
        name: 'Dhaka',
        upazilas: ['Dhanmondi', 'Gulshan', 'Banani', 'Mirpur', 'Uttara', 'Mohammadpur', 'Motijheel', 'Badda', 'Savar', 'Keraniganj'],
      },
      {
        name: 'Faridpur',
        upazilas: ['Faridpur Sadar', 'Boalmari', 'Alfadanga', 'Bhanga', 'Madhukhali'],
      },
      {
        name: 'Gazipur',
        upazilas: ['Gazipur Sadar', 'Tongi', 'Kaliakair', 'Kapasia', 'Sreepur'],
      },
      {
        name: 'Narayanganj',
        upazilas: ['Narayanganj Sadar', 'Sonargaon', 'Rupganj', 'Bandar'],
      },
      {
        name: 'Tangail',
        upazilas: ['Tangail Sadar', 'Mirzapur', 'Madhupur', 'Delduar'],
      },
    ],
  },
  {
    name: 'Chattogram',
    districts: [
      {
        name: 'Chattogram',
        upazilas: ['Panchlaish', 'Kotwali', 'Halishahar', 'Agrabad', 'Pahartali', 'Sitakunda'],
      },
      {
        name: "Cox's Bazar",
        upazilas: ["Cox's Bazar Sadar", 'Teknaf', 'Ukhia', 'Ramu'],
      },
      {
        name: 'Cumilla',
        upazilas: ['Cumilla Sadar', 'Daudkandi', 'Chandina', 'Laksam'],
      },
    ],
  },
  {
    name: 'Rajshahi',
    districts: [
      {
        name: 'Rajshahi',
        upazilas: ['Boalia', 'Motihar', 'Rajpara', 'Paba', 'Godagari'],
      },
      {
        name: 'Bogura',
        upazilas: ['Bogura Sadar', 'Sherpur', 'Shibganj'],
      },
      {
        name: 'Pabna',
        upazilas: ['Pabna Sadar', 'Ishwardi', 'Bera'],
      },
    ],
  },
  {
    name: 'Sylhet',
    districts: [
      {
        name: 'Sylhet',
        upazilas: ['Sylhet Sadar', 'Beanibazar', 'Golapganj', 'Companiganj'],
      },
      {
        name: 'Moulvibazar',
        upazilas: ['Moulvibazar Sadar', 'Sreemangal', 'Kamalganj'],
      },
    ],
  },
  {
    name: 'Khulna',
    districts: [
      {
        name: 'Khulna',
        upazilas: ['Khulna Sadar', 'Sonadanga', 'Khalishpur', 'Digholia'],
      },
      {
        name: 'Jashore',
        upazilas: ['Jashore Sadar', 'Benapole', 'Jhikargacha'],
      },
    ],
  },
  {
    name: 'Rangpur',
    districts: [
      {
        name: 'Rangpur',
        upazilas: ['Rangpur Sadar', 'Pirgacha', 'Mithapukur'],
      },
      {
        name: 'Dinajpur',
        upazilas: ['Dinajpur Sadar', 'Parbatipur', 'Birganj'],
      },
    ],
  },
  {
    name: 'Mymensingh',
    districts: [
      {
        name: 'Mymensingh',
        upazilas: ['Mymensingh Sadar', 'Trishal', 'Muktagachha'],
      },
      {
        name: 'Jamalpur',
        upazilas: ['Jamalpur Sadar', 'Sarishabari', 'Melandaha'],
      },
    ],
  },
  {
    name: 'Barishal',
    districts: [
      {
        name: 'Barishal',
        upazilas: ['Barishal Sadar', 'Bakerganj', 'Banaripara'],
      },
    ],
  },
];
