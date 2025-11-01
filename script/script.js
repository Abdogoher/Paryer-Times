function getPraerTimeies(cityName) {
  let params = {
    country: "EG",
    city: cityName, //"Cairo",
  };
  axios
    .get("https://api.aladhan.com/v1/timingsByCity", { params })
    .then((response) => {
      const timings = response.data.data.timings;
      filltime("Fajr", timings.Fajr);
      filltime("Sunrise", timings.Sunrise);
      filltime("Dhuhr", timings.Dhuhr);
      filltime("Asr", timings.Asr);
      filltime("Maghrib", timings.Maghrib);
      filltime("Isha", timings.Isha);

      const readabledate = response.data.data.date.hijri.weekday.ar;
      const month = response.data.data.date.gregorian.date;
      document.getElementById("date").innerHTML = readabledate + " " + month;
    })
    .catch((error) => console.log(error));
}
const cities = [
  {
    arabicName: "الدقهلية",
    name: "Dakahlia",
  },
  {
    arabicName: "الإسكندرية",
    name: "Alexandria",
  },
  {
    arabicName: "القاهرة",
    name: "Cairo",
  },
  {
    arabicName: "الأقصر",
    name: "Luxor",
  },
  {
    arabicName: "أسوان",
    name: "Aswan",
  },
  
  {
    arabicName: "البحر الأحمر",
    name: "Red Sea",
  },
  
  {
    arabicName: "البحيرة",
    name: "Beheira",
  },
  
  {
    arabicName: "الفيوم",
    name: "Faiyum",
  },
  
  {
    arabicName: "الغربية",
    name: "Gharbia",
  },
  
  {
    arabicName: "الإسماعيلية",
    name: "Ismailia",
  },
  
  {
    arabicName: "الجيزة",
    name: "Giza",
  },
  
  {
    arabicName: "المنُوفيّة",
    name: "Monufia",
  },
  
  {
    arabicName: "المنيا",
    name: "Minya",
  },
  
  {
    arabicName: "القليوبية",
    name: "Qalyubia",
  },
  {
    arabicName: "الوادي الجديد",
    name: "New Valley",
  },
  {
    arabicName: "السويس",
    name: "Suez",
  },
  {
    arabicName: "أسيوط",
    name: "Asyut",
  },
  {
    arabicName: "بني سويف",
    name: "Beni Suef",
  },
  {
    arabicName: "بورسعيد",
    name: "Port Said",
  },
  {
    arabicName: "دمياط",
    name: "Damietta",
  },
  {
    arabicName: "جنوب سيناء",
    name: "South Sinai",
  },
  {
    arabicName: "كفر الشيخ",
    name: "Kafr el-Sheikh",
  },
  
  {
    arabicName: "مطروح",
    name: "Matrouh",
  },
  
  {
    arabicName: "قنا",
    name: "Qena",
  },
  
  {
    arabicName: "شمال سيناء",
    name: "North Sinai",
  },
  
  {
    arabicName: "سوهاج",
    name: "Sohag",
  },
];
getPraerTimeies("Cairo");

const filltime = (id, time) => {
  document.getElementById(id).innerHTML = time;
};

for (let city of cities) {
  const content = `
        <option>${city.arabicName}</option>`;
  document.getElementById("cities").innerHTML += content;
}
document.getElementById("cities").addEventListener("change", function () {
  document.getElementById("tittle").innerHTML = this.value;
  let cityName = "";
  for (let city of cities) {
    if (city.arabicName == this.value) {
      cityName = city.name;
    }
  }
  getPraerTimeies(cityName);
});
