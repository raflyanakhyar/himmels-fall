module.exports = {
  mode: 'jit',
  purge: ['./pages/**/*.{js,ts,jsx,tsx}', './components/**/*.{js,ts,jsx,tsx}'],
  darkMode: false, // or 'media' or 'class'
  theme: {
    extend: {
      fontFamily: {
        'sans': ['Kodchasan']
      },
      colors: {
        'discord-color': '#7289DA',
        'twitter-color': '#00ACEE',
        'header': '#454545',
        'showcase': '#333333',
        'ras': '#272727',
        'ras-tab': '#484848',
        'ras-human': '#FF4B4B',
        'ras-fishman': '#1277c4',
        'ras-beastman': '#959595',
        'ras-birdman': '#ebc034',
        'ras-elf': '#28c928',
        'ras-desc': '#C4C4C4',
        'map': '#C2C2C2',
        'perks': '#232323',
        'perks-card': '#DFDFDF',
        'checklist': '#858585',
        'roadmap': '#E1E1E1',
        'stage': '#323232',
        'team': '#272727',
        'team-name': '#FFDB5A',
        'footer': '#DCDCDC',
        'faq': '#434343',
        'answer': '#9C9C9C',
        'mint':'#373737',
        'tittlemint':'#676767',
        'buttonmint':'#74B057',
        'backmint' : '#444444',
        'explan' : '#CCCCCC',
      },
    }
  },
  variants: {
    extend: {},
  },
  plugins: [],
}