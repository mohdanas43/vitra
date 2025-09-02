"use client";
import clsx from "clsx";
import React, { useEffect, useState } from "react";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import ProgressBar from "./progressbar";
import Next from "@/public/icons/next";
import Prev from "@/public/icons/prev";
import { motion } from "framer-motion";
import Search from "@/public/icons/search";
import countries from "@/utils/countries";
import Arrowdown from "@/public/icons/arrowdown";
import { useToast } from "@/hooks/use-toast";
import Selected from "@/public/icons/selected";
import Notselected from "@/public/icons/notselected";
import Man from "@/public/images/man.png";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";

import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import Image from "next/image";
import useDraggableScroll from "./draggablescroll";
import { E1, E2, E3, H1, H2, H3, S1, S2, S3 } from "@/public/icons/popupsvg";
import axios from "axios";
import Padding from "./padding";
const Button1 = ({ text, className, wfull }) => {
  const {
    scrollContainerRef,
    onMouseDown,
    onMouseLeave,
    onMouseUp,
    onMouseMove,
    dragged,
  } = useDraggableScroll();
  const { toast } = useToast();
  const [transform, settransform] = useState(0);
  const [sheetopen, setsheetopen] = useState(false);
  const [manscale, setmanscale] = useState(1);
  const [tab, setTab] = useState(1);
  const [phone, setphone] = useState();
  const [pop, setpop] = useState(false);
  const [fullname, setfullName] = useState();
  const [email, setEmail] = useState();
  const [showOptions, setShowOptions] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [processname, setProcessName] = useState("Personal Details");
  const [gender, setgender] = useState("M");
  const [age, setage] = useState(12);
  const [weight, setweight] = useState(20);
  const [athlete, setathlete] = useState("No");
  const [sleepquality, setsleepquality] = useState("0-3 Hours (Low)");
  const [foodallergies, setfoodallergies] = useState("no");
  const [userfoodallergies, setuserfoodallergies] = useState(null);
  const [healthissues, sethealthissues] = useState("no");
  const [userhealthissues, setuserhealthissues] = useState(null);
  const [height, setheight] = useState("5'0");
  const [healthgoal, sethealthgoal] = useState(null);
  const [stresslevel, setstresslevel] = useState(null);
  const [sunlightlevel, setsunlightlevel] = useState(null);
  const [heightscale, setheightscale] = useState(90);
  const [loading, setloading] = useState(false);
  const [protien, setprotien] = useState();
  const [responses, setResponses] = useState({
    energyandfatigue: {
      feelfatiguedorweak: "no",
      mouthsores: "no",
      difficultyconcentratingorbrainfog: "no",
      dizzyorlightheaded: "no",
      muscleweaknessorfatigue: "no",
      difficultyrecoveringfromphysicalactivity: "no",
    },
    skinhairandnails: {
      hairchanges: "no",
      skincondition: "no",
      brittlenails: "no",
      skinpigmentation: "no",
      nailchanges: "no",
      hairtexturecolor: "no",
      nailgrowth: "no",
    },
    visionandsensory: {
      visionproblems: "no",
      smellchanges: "no",
      dryeyes: "no",
      tastechanges: "no",
    },
    muscleandbone: {
      musclecramps: "no",
      bonepain: "no",
      restlesslegs: "no",
      bruisingbleeding: "no",
      bonefractures: "no",
      musclecrampsduringexercise: "no",
    },
    moodandcognitive: {
      moodchanges: "no",
      libidochanges: "no",
      menstrualcyclechanges: "no",
      cognitivefunctionchanges: "no",
    },
    infectionandwoundhealing: {
      frequentinfections: "no",
      cankersores: "no",
      recurrentinfections: "no",
    },
    tasteandtemperature: {
      tastechanges: "no",
      coldhandsfeet: "no",
      weightloss: "no",
      sleepissues: "no",
      poorappetite: "no",
      irregularheartbeats: "no",
      frequentheadaches: "no",
      temperatureissues: "no",
    },
  });
  const questions = [
    {
      key: "feelfatiguedorweak",
      text: "Do you frequently feel fatigued or weak?",
      options: ["yes", "no", "sometime"],
    },
    {
      key: "mouthsores",
      text: "Do your gums bleed easily, or do you have frequent mouth sores?",
      options: ["yes", "no", "sometime"],
    },
    {
      key: "difficultyconcentratingorbrainfog",
      text: "Do you have difficulty concentrating or experience 'brain fog'?",
      options: ["yes", "no", "sometime"],
    },
    {
      key: "dizzyorlightheaded",
      text: "Do you often feel dizzy or light-headed?",
      options: ["yes", "no", "sometime"],
    },
    {
      key: "muscleweaknessorfatigue",
      text: "Do you experience frequent muscle weakness or fatigue?",
      options: ["yes", "no", "sometime"],
    },
    {
      key: "difficultyrecoveringfromphysicalactivity",
      text: "Do you have difficulty recovering from physical activity?",
      options: ["yes", "no", "sometime"],
    },
  ];
  const questions1 = [
    {
      key: "hairchanges",
      text: "Have you noticed any changes in your hair, such as thinning or excessive loss?",
      options: ["yes", "no", "sometime"],
    },
    {
      key: "skincondition",
      text: "Do you have dry, scaly, or rough skin?",
      options: ["yes", "no", "sometime"],
    },
    {
      key: "brittlenails",
      text: "Do you have brittle nails that chip or break easily?",
      options: ["yes", "no", "sometime"],
    },
    {
      key: "skinpigmentation",
      text: "Have you noticed any changes in your skin pigmentation?",
      options: ["yes", "no", "sometime"],
    },
    {
      key: "nailchanges",
      text: "Have you noticed any changes in your nails, such as spoon-shaped or ridged nails?",
      options: ["yes", "no", "sometime"],
    },
    {
      key: "hairtexturecolor",
      text: "Have you noticed any changes in your hair texture or color?",
      options: ["yes", "no", "sometime"],
    },
    {
      key: "nailgrowth",
      text: "Have you noticed any changes in your fingernail or toenail growth?",
      options: ["yes", "no", "sometime"],
    },
  ];
  const questions3 = [
    {
      key: "visionproblems",
      text: "Have you experienced any vision problems, particularly at night?",
      options: ["yes", "no", "sometime"],
    },
    {
      key: "smellchanges",
      text: "Have you noticed any changes in your sense of smell?",
      options: ["yes", "no", "sometime"],
    },
    {
      key: "dryeyes",
      text: "Do you have dry eyes or difficulty producing tears?",
      options: ["yes", "no", "sometime"],
    },
    {
      key: "tastechanges",
      text: "Have you experienced any changes in your sense of taste?",
      options: ["yes", "no", "sometime"],
    },
  ];
  const questions4 = [
    {
      key: "musclecramps",
      text: "Have you experienced unexplained muscle cramps or twitches?",
      options: ["yes", "no", "sometime"],
    },
    {
      key: "bonepain",
      text: "Have you experienced any bone pain or weakness?",
      options: ["yes", "no", "sometime"],
    },
    {
      key: "restlesslegs",
      text: "Do you experience restless leg syndrome or leg cramps at night?",
      options: ["yes", "no", "sometime"],
    },
    {
      key: "bruisingbleeding",
      text: "Have you experienced unexplained bruising or bleeding?",
      options: ["yes", "no", "sometime"],
    },
    {
      key: "bonefractures",
      text: "Do you have a history of bone fractures or osteoporosis?",
      options: ["yes", "no", "sometime"],
    },
    {
      key: "musclecrampsduringexercise",
      text: "Do you experience frequent muscle cramps during exercise?",
      options: ["yes", "no", "sometime"],
    },
  ];
  const questions5 = [
    {
      key: "moodchanges",
      text: "Have you noticed any changes in your mood, such as increased irritability or depression?",
      options: ["yes", "no", "sometime"],
    },
    {
      key: "libidochanges",
      text: "Have you noticed any changes in your libido or sexual function?",
      options: ["yes", "no", "sometime"],
    },
    {
      key: "menstrualcyclechanges",
      text: "Have you experienced any changes in your menstrual cycle (for women)?",
      options: ["yes", "no", "sometime"],
    },
    {
      key: "cognitivefunctionchanges",
      text: "Have you noticed any changes in your cognitive function or memory?",
      options: ["yes", "no", "sometime"],
    },
  ];
  const questions6 = [
    {
      key: "frequentinfections",
      text: "Do you experience frequent infections or slow wound healing?",
      options: ["yes", "no", "sometime"],
    },
    {
      key: "cankersores",
      text: "Do you have frequent canker sores or cold sores?",
      options: ["yes", "no", "sometime"],
    },
    {
      key: "recurrentinfections",
      text: "Have you had any issues with recurrent infections?",
      options: ["yes", "no", "sometime"],
    },
  ];
  const questions7 = [
    {
      key: "tastechanges",
      text: "Have you noticed any changes in taste or a burning sensation in your mouth?",
      options: ["yes", "no", "sometime"],
    },
    {
      key: "coldhandsfeet",
      text: "Do you often feel cold, especially in your hands and feet?",
      options: ["yes", "no", "sometime"],
    },
    {
      key: "weightloss",
      text: "Have you experienced unexplained weight loss?",
      options: ["yes", "no", "sometime"],
    },
    {
      key: "sleepissues",
      text: "Do you have difficulty sleeping or staying asleep?",
      options: ["yes", "no", "sometime"],
    },
    {
      key: "poorappetite",
      text: "Do you have a poor appetite?",
      options: ["yes", "no", "sometime"],
    },
    {
      key: "irregularheartbeats",
      text: "Have you had any issues with irregular heartbeats or palpitations?",
      options: ["yes", "no", "sometime"],
    },
    {
      key: "frequentheadaches",
      text: "Do you have frequent headaches or migraines?",
      options: ["yes", "no", "sometime"],
    },
    {
      key: "temperatureissues",
      text: "Do you have difficulty maintaining body temperature or sweat excessively?",
      options: ["yes", "no", "sometime"],
    },
  ];

  const [selectedCountry, setSelectedCountry] = useState({
    code: "IN",
    name: "India",
    phone: "91",
    phoneLength: 10,
  });
  const handleHeightChange = (newHeight, size) => {
    console.log(newHeight);
    setheight(newHeight);
    setheightscale(size);
  };

  const handleSelection = (section, key, value) => {
    setResponses(prev => ({
      ...prev,
      [section]: {
        ...prev[section],
        [key]: value, // Use computed property names to dynamically set the key
      },
    }));
  };
  const handleScroll = e => {
    const scrollPosition = e.currentTarget.scrollLeft;
    const totalScrollableWidth =
      e.currentTarget.scrollWidth - e.currentTarget.clientWidth;

    // Apply a scaling factor to reduce the scroll speed
    const scalingFactor = 0.5; // Lower values slow down the scroll
    const adjustedScrollPosition = scrollPosition * scalingFactor;

    // Calculate the relative scroll percentage
    const scrollPercent = adjustedScrollPosition / totalScrollableWidth;

    // Calculate the index based on the adjusted scroll percentage
    const index = Math.round(scrollPercent * (heightData.length - 1));

    if (index >= 0 && index < heightData.length) {
      const selectedHeight = `${heightData[index].ft}'${heightData[index].in}`;
      handleHeightChange(selectedHeight, heightData[index].size);
    }
  };

  useEffect(() => {
    if (tab == 2) {
      settransform(-100);
      setProcessName("Health & Lifestyle");
    }
    if (tab == 1) {
      settransform(0);
      setProcessName("Personal Details");
    }
    if (tab == 3) {
      settransform(-200);
      setProcessName("Health & Lifestyle");
    }
    if (tab == 4) {
      settransform(-300);
    }
    if (tab == 5) {
      settransform(-400);
    }
    if (tab == 6) {
      settransform(-500);
    }
    if (tab == 7) {
      settransform(-600);
    }
    if (tab == 8) {
      settransform(-700);
    }
    if (tab == 9) {
      settransform(-800);
    }
    if (tab == 10) {
      settransform(-900);
    }
    if (tab == 11) {
      settransform(-1000);
    }
    if (tab == 12) {
      settransform(-1100);
    }
  }, [tab]);
  const handleMobileNumberChange = e => {
    const maxMobileLength = selectedCountry.phoneLength;
    const inputNumber = e.target.value.replace(/\D/g, "");
    const numericInput = inputNumber.replace(/\D/g, "");
    const data = {
      countryCode: selectedCountry.code,
      PhoneCode: selectedCountry.phone,
      mobileNumber: numericInput,
      phoneLength: selectedCountry.phoneLength,
      phoneNumber: "+" + selectedCountry.phone + numericInput,
    };

    setphone(data);
  };
  const validatephone = phone => {
    // Destructure phone object
    if (!phone) {
      return "Mobile number is required";
    }

    if (phone) {
      const { mobileNumber, phoneLength } = phone;

      if (mobileNumber.length === parseInt(phoneLength)) {
        return true; // Mobile number length is valid
      } else {
        return `Mobile number should have ${phoneLength} digits.`; // Return error message
      }
    }
  };
  const heightData = [
    { ft: 3, in: 0, size: 90 },
    { ft: 3, in: 1, size: 91 },
    { ft: 3, in: 2, size: 91.5 },
    { ft: 3, in: 3, size: 92 },
    { ft: 3, in: 4, size: 92.5 },
    { ft: 3, in: 5, size: 93 },
    { ft: 3, in: 6, size: 93.5 },
    { ft: 3, in: 7, size: 94 },
    { ft: 3, in: 8, size: 95 },
    { ft: 3, in: 9, size: 95.5 },
    { ft: 3, in: 10, size: 96 },
    { ft: 3, in: 11, size: 97 },
    { ft: 4, in: 0, size: 100 },
    { ft: 4, in: 1, size: 101 },
    { ft: 4, in: 2, size: 101.5 },
    { ft: 4, in: 3, size: 102 },
    { ft: 4, in: 4, size: 102.5 },
    { ft: 4, in: 5, size: 103 },
    { ft: 4, in: 6, size: 103.5 },
    { ft: 4, in: 7, size: 104 },
    { ft: 4, in: 8, size: 105 },
    { ft: 4, in: 9, size: 105.5 },
    { ft: 4, in: 10, size: 106 },
    { ft: 4, in: 11, size: 107 },
    { ft: 5, in: 0, size: 108 },
    { ft: 5, in: 1, size: 109 },
    { ft: 5, in: 2, size: 110 },
    { ft: 5, in: 3, size: 111 },
    { ft: 5, in: 4, size: 112 },
    { ft: 5, in: 5, size: 113 },
    { ft: 5, in: 6, size: 114 },
    { ft: 5, in: 7, size: 115 },
    { ft: 5, in: 8, size: 116 },
    { ft: 5, in: 9, size: 117 },
    { ft: 5, in: 10, size: 118 },
    { ft: 5, in: 11, size: 119 },
    { ft: 6, in: 0, size: 120 },
    { ft: 6, in: 1, size: 121 },
    { ft: 6, in: 2, size: 122 },
    { ft: 6, in: 3, size: 123 },
    { ft: 6, in: 4, size: 123.5 },
    { ft: 6, in: 5, size: 124 },
    { ft: 6, in: 6, size: 124.5 },
    { ft: 6, in: 7, size: 125.5 },
    { ft: 6, in: 8, size: 126 },
    { ft: 6, in: 9, size: 126.5 },
    { ft: 6, in: 10, size: 127 },
    { ft: 6, in: 11, size: 127.5 },
    { ft: 7, in: 0, size: 128 },
    { ft: 7, in: 1, size: 129 },
    { ft: 7, in: 2, size: 130 },
    { ft: 7, in: 3, size: 131 },
    { ft: 7, in: 4, size: 132 },
    { ft: 7, in: 5, size: 133 },
    { ft: 7, in: 6, size: 134 },
    { ft: 7, in: 7, size: 135 },
    { ft: 7, in: 8, size: 136 },
    { ft: 7, in: 9, size: 137 },
    { ft: 7, in: 10, size: 138 },
    { ft: 7, in: 11, size: 139 },
    { ft: 8, in: 0, size: 140 },
    { ft: 8, in: 1, size: 141 },
    { ft: 8, in: 2, size: 142 },
    { ft: 8, in: 3, size: 143 },
    { ft: 8, in: 4, size: 144 },
    { ft: 8, in: 5, size: 145 },
    { ft: 8, in: 6, size: 146 },
    { ft: 8, in: 7, size: 147 },
    { ft: 8, in: 8, size: 148 },
    { ft: 8, in: 9, size: 149 },
    { ft: 8, in: 10, size: 150 },
    { ft: 8, in: 11, size: 151 },
    { ft: 9, in: 0, size: 152 },
    { ft: 9, in: 1, size: 153 },
    { ft: 9, in: 2, size: 154 },
    { ft: 9, in: 3, size: 155 },
    { ft: 9, in: 4, size: 156 },
    { ft: 9, in: 5, size: 157 },
    { ft: 9, in: 6, size: 158 },
    { ft: 9, in: 7, size: 159 },
    { ft: 9, in: 8, size: 160 },
    { ft: 9, in: 9, size: 161 },
    { ft: 9, in: 10, size: 162 },
    { ft: 9, in: 11, size: 163 },
    { ft: 10, in: 0, size: 164 },
    { ft: 10, in: 1, size: 165 },
    { ft: 10, in: 2, size: 166 },
    { ft: 10, in: 3, size: 167 },
    { ft: 10, in: 4, size: 168 },
    { ft: 10, in: 5, size: 169 },
    { ft: 10, in: 6, size: 170 },
    { ft: 10, in: 7, size: 171 },
    { ft: 10, in: 8, size: 172 },
    { ft: 10, in: 9, size: 173 },
    { ft: 10, in: 10, size: 174 },
    { ft: 10, in: 11, size: 175 },
    { ft: 11, in: 0, size: 176 },
    { ft: 11, in: 1, size: 177 },
    { ft: 11, in: 2, size: 178 },
    { ft: 11, in: 3, size: 179 },
    { ft: 11, in: 4, size: 180 },
    { ft: 11, in: 5, size: 181 },
    { ft: 11, in: 6, size: 182 },
    { ft: 11, in: 7, size: 183 },
    { ft: 11, in: 8, size: 184 },
    { ft: 11, in: 9, size: 185 },
    { ft: 11, in: 10, size: 186 },
    { ft: 11, in: 11, size: 187 },
  ];

  const validateEmail = email => {
    const re = /\S+@\S+\.\S+/;
    return re.test(email);
  };
  const handlenext = () => {
    if (tab == 1) {
      console.log("working");
      const validationResult = validatephone(phone);
      if (!fullname) {
        toast({
          title: "Name is required",
        });
      } else if (!validateEmail(email)) {
        toast({
          title: "Invalid Email",
        });
      } else if (validationResult !== true) {
        toast({
          title: validationResult,
        });
      } else {
        setTab(2);
      }
    } else if (tab == 2) {
      setTab(3);
    } else if (tab == 3) {
      setTab(4);
    } else if (tab == 4) {
      if (healthissues == "yes" && !userhealthissues) {
        toast({
          title: "Provide your health issue",
        });
      } else if (foodallergies == "yes" && !userfoodallergies) {
        toast({
          title: "Provide your food allergies",
        });
      } else {
        setTab(5);
      }
    } else if (tab == 5) {
      if (!healthgoal) {
        toast({
          title: "Please select your health goal",
        });
      } else if (!stresslevel) {
        toast({
          title: "Please select your stress level",
        });
      } else if (!sunlightlevel) {
        toast({
          title: "Please select your sunlight level",
        });
      } else {
        setTab(6);
      }
    } else if (tab == 6) {
      setTab(7);
    } else if (tab == 7) {
      setTab(8);
    } else if (tab == 8) {
      setTab(9);
    } else if (tab == 9) {
      setTab(10);
    } else if (tab == 10) {
      setTab(11);
    } else if (tab == 11) {
      setTab(12);
    } else if (tab == 12) {
      predictProteinRequirement();
    }
  };
  const filteredCountries = countries.filter(
    country =>
      country.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      country.code.toLowerCase().includes(searchTerm.toLowerCase()) ||
      country.phone.toString().includes(searchTerm)
  );

  const predictProteinRequirement = async () => {
    setloading(true);
    try {
      const response = await axios.post(
        "https://backend.vitasenseai.com/predict",
        {
          name: fullname,
          email: email,
          phone: phone?.phoneNumber,
          gender: gender,
          age: age,
          weight: weight,
          height: height,
          activity: "Active",
          athlete: athlete,
          pregnancy: "No",
          lactation: "No",
          goal: "Muscle gain",
          stress: stresslevel,
          sleep: sleepquality,
          allergies: userfoodallergies,
          healthissues: userhealthissues,
          sunexposure: sunlightlevel,
          currentmedications: "No",
        }
      );
      setsheetopen(false);
      setpop(true);
      setprotien(response.data.prediction);
      // toast({
      //   title: "Protein Requirement Prediction",
      //   description: response.data.prediction,
      // })
    } catch (error) {
      // Handle error
      toast({
        title: "Somewhere went wrong try again",
      });
      console.error(
        "Error during prediction request:",
        error.response ? error.response.data : error.message
      );
    }
    setloading(false);
  };

  return (
    <div>
      {pop && protien && (
        <div className="h-[100vh] w-full font-Circular bg-[#00000025] text-[#848484] fixed top-0 z-[70000] left-0 flex justify-center items-center   ">
          <Padding className={""}>
            <div className=" bg-white z-20 relative h-[200px] rounded-2xl   w-full md:w-[400px] max-w-[400px] ">
              <div className="px-6 py-5   ">
                <div className="text-[20px] text-[#1A1919] font-Circular font-bold ">
                  Your Daily Protein Requirment
                </div>
                <div className=" flex flex-col gap-1 pt-2 font-medium  max-w-[239px] ">
                  <div>{protien?.split("/")[0]} </div>{" "}
                  <div>Check Email for detailed insight</div>
                </div>
              </div>
              <div className="px-5 py-5 ">
                <div
                  onClick={() => {
                    location.reload();
                  }}
                  className=" cursor-pointer px-7 rounded-full py-3 border-[1px] w-[93px]  border-[#677D89] text-[#677D89] "
                >
                  {" "}
                  Okay
                </div>
              </div>
            </div>
          </Padding>
        </div>
      )}
      <div>
        <Sheet open={sheetopen}>
          <SheetTrigger
            onClick={() => {
              setsheetopen(true);
            }}
            className={wfull}
          >
            {" "}
            <div
              className={clsx(
                "  font-Circular tracking-[-2%]  font-normal hover:cursor-pointer flex justify-center  items-center  text-[0.8rem] md:text-[0.9rem] lg:text-[0.9rem] leading-none rounded-full px-4 py-3   md:px-5  md:py-4 md:pb-3.5",
                className,
                wfull || "w-max"
              )}
            >
              {text}
            </div>
          </SheetTrigger>
          <SheetContent setsheetopen={setsheetopen}>
            <div className=" font-Neue   text-[#29495B] flex flex-col relative h-full w-full gap-4">
              <div className=" text-[#61AEC9] font-Neue font-medium text-[2rem]">
                {processname}
              </div>
              <div className=" h-full w-full   border-[#EEEEEE] rounded-2xl overflow-hidden  border-[1px]">
                <div
                  style={{ transform: `translateX(${transform}%)` }}
                  className=" flex flex-row transition-all h-full   duration-1000 max-w-[100%] min-w-[100%]"
                >
                  <div
                    id="one"
                    className=" relative  min-w-[100%] max-w-[100%] h-full overflow-y-scroll   gap-4 flex flex-col p-4 md:p-6   "
                  >
                    <div className=" flex flex-col gap-2 ">
                      <div className="  tracking-tighter font-medium text-[0.95rem] text-[#3E6775]">
                        Name
                      </div>
                      <input
                        type="text"
                        className=" focus:border-[#DCE3E8]    w-full md:w-[90%] transition-all placeholder:tracking-tight h-12 outline-none bg-[#fff] border-[1px] py-4 pl-4 pr-6  placeholder:text-[0.9rem] border-[#EEEFF3]  rounded-lg "
                        placeholder="Enter Your full Name"
                        onChange={e => setfullName(e.target.value)}
                      />
                    </div>
                    <div className=" flex flex-col gap-2 ">
                      <div className="  tracking-tighter font-medium text-[0.95rem] text-[#3E6775]">
                        Email
                      </div>
                      <input
                        type="text"
                        className=" focus:border-[#DCE3E8]   w-full md:w-[90%] transition-all placeholder:tracking-tight h-12 outline-none bg-[#fff] border-[1px] py-4 pl-4 pr-6  placeholder:text-[0.9rem] border-[#EEEFF3]  rounded-lg "
                        placeholder="Enter Your email"
                        onChange={e => setEmail(e.target.value)}
                      />
                    </div>

                    <div className=" flex flex-col ">
                      <div className=" flex flex-col gap-2">
                        <div className="  tracking-tighter font-medium text-[0.95rem] text-[#3E6775]">
                          Phone Number
                        </div>
                        <div className="country-list  w-full md:w-[90%] ">
                          <div className=" relative w-full bg-[#fff] rounded-2xl  h-12 flex items-center ">
                            <div
                              className="flex left-1 gap-1 bg-[#fff] border-[1px] border-[#EDEEF4] absolute top-[50%] -translate-y-1/2 cursor-pointer px-3 md:px-3 py-2 rounded-lg"
                              onClick={e => {
                                setShowOptions(!showOptions);
                              }}
                            >
                              <div className="flex items-center">
                                <img
                                  src={`/flags/${selectedCountry.code.toLowerCase()}.svg`}
                                  className="h-[1rem] inline-block w-[1rem]  rounded-lg object-cover"
                                  alt=""
                                />
                              </div>
                              <div className=" flex justify-center gap-1 items-center">
                                <div className="flex justify-center items-center w-full    font-medium h-max leading-0">
                                  {` +${selectedCountry.phone}`}
                                </div>
                                <div
                                  style={{ ease: [0.43, 0.13, 0.23, 0.96] }}
                                  className={clsx(
                                    showOptions ? "rotate-180" : "rotate-0",
                                    " transition-all hidden md:block   duration-500"
                                  )}
                                >
                                  <Arrowdown
                                    width={10}
                                    height={10}
                                    color={"#292D32"}
                                  />
                                </div>
                              </div>
                            </div>
                            <input
                              // ref={numberref}
                              id="1"
                              className=" select-none     placeholder:text-[0.9rem]  pl-[4.8rem]   md:pl-[6.5rem] bg-[#fff] py-4 w-[100%] px-2 h-full hover:cursor-pointer outline-none  rounded-lg focus:border-[#DCE3E8] border-[1px]  duration-300  text-[.9rem]   "
                              placeholder="Enter your mobile number"
                              type="tel"
                              value={phone?.mobileNumber}
                              onChange={handleMobileNumberChange} // Call the new handler for mobile number change
                              // onKeyDown={handleInputKeyDown}
                              autoComplete="off"
                            />
                          </div>

                          <div className=" relative">
                            <motion.div
                              onClick={e => e.stopPropagation()}
                              initial={{
                                height: 0,
                              }}
                              animate={{
                                height: showOptions ? "180px" : 0,
                              }}
                              transition={{
                                duration: 0.5,
                                ease: [0.43, 0.13, 0.23, 0.96],
                              }}
                              id=""
                              className={clsx(
                                "country-options     hover:cursor-pointer  w-[100%] absolute z-[100]     bg-[#FFFFFF]  rounded-lg my-2   overflow-hidden "
                              )}
                            >
                              <div className=" px-3 border-[1px] h-[100%] w-[100%] border-[#EDEEF4]  rounded-lg">
                                <div
                                  onClick={e => e.stopPropagation()}
                                  className="relative w-[100%] "
                                >
                                  <div className="absolute left-4 top-[20px]">
                                    <Search
                                      color={"#000000"}
                                      height={18}
                                      width={18}
                                    />
                                  </div>
                                  <input
                                    className="border-[#E5E7EB] hover:cursor-pointer w-[100%] duration-300 bg-[#F9FAFB]  outline-none  rounded-lg pl-10 py-2 my-2 border-[1px]"
                                    type="text"
                                    placeholder="Search country"
                                    value={searchTerm}
                                    onChange={e => {
                                      setSearchTerm(e.target.value);
                                    }}
                                  />
                                </div>
                                <div
                                  className="max-h-[14rem] absolute  overflow-scroll"
                                  id="nested"
                                >
                                  <div id="nested-content">
                                    {filteredCountries.map(country => (
                                      <div
                                        className="  "
                                        key={country.code}
                                        onClick={() => {
                                          setSelectedCountry(country);
                                          setShowOptions(false);
                                        }}
                                      >
                                        <div className="flex gap-3  py-3">
                                          <div className="flex justify-center items-center col-start-1 row-span-2">
                                            {" "}
                                            <img
                                              src={`/flags/${country.code.toLowerCase()}.svg`}
                                              className="h-[2rem] inline-block w-[2rem]  rounded-full object-cover"
                                              alt=""
                                            />
                                          </div>
                                          <div>
                                            <div className="flex items-center ">
                                              {" "}
                                              +{country.phone}
                                            </div>
                                            <div className="">
                                              {country.name}
                                            </div>
                                          </div>
                                        </div>
                                      </div>
                                    ))}
                                  </div>
                                </div>
                              </div>
                            </motion.div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div
                    id="two"
                    className=" pb-[8rem] md:pb-0  relative  min-w-[100%] max-w-[100%] h-full overflow-y-scroll   gap-8 flex flex-col p-4 md:p-6   "
                  >
                    <div className=" flex flex-col gap-2 ">
                      <div className="  tracking-tighter font-medium text-[0.95rem] text-[#3E6775]">
                        Gender
                      </div>
                      <div className=" flex flex-col gap-2 font-medium">
                        <div
                          onClick={() => {
                            setgender("M");
                          }}
                          className=" cursor-pointer flex gap-2 items-center"
                        >
                          {gender == "M" ? <Selected /> : <Notselected />}
                          Male
                        </div>
                        <div
                          onClick={() => {
                            setgender("F");
                          }}
                          className=" cursor-pointer flex gap-2 items-center"
                        >
                          {gender == "F" ? <Selected /> : <Notselected />}
                          Female
                        </div>
                      </div>
                    </div>
                    <div className=" flex flex-col gap-4 ">
                      <div className="  tracking-tighter flex justify-between font-medium text-[0.95rem] text-[#3E6775]">
                        <div>Age</div>
                        <div className=" w-[60px] h-[30px] leading-none rounded-lg flex text-[#84979D]  justify-center items-center bg-[#FDFEFF] border-[#DCE3E8] border-[1px]">
                          {age}
                        </div>
                      </div>
                      <input
                        value={age}
                        type="range"
                        min={12}
                        max={150}
                        onChange={e => setage(e.target.value)}
                        style={{
                          background: `linear-gradient(to right, #61AEC9 calc(((${age} - ${12}) / (${150} - ${12})) * 100%), #E9F4F8 calc(((${age} - ${12}) / (${150} - ${12})) * 100%))`, // Selected area color
                          appearance: "none", // Remove default styling
                          outline: "none", // Remove outline
                          height: "5px", // Height of the track
                          borderRadius: "5px", // Optional: for rounded corners
                          width: "100%", // Full width
                        }}
                        className="custom-range" // Add your custom class if needed
                      />
                    </div>
                    <div className=" flex flex-col gap-4 ">
                      <div className="  tracking-tighter flex justify-between font-medium text-[0.95rem] text-[#3E6775]">
                        <div>Weight (kg)</div>
                        <div className=" w-[60px] h-[30px] leading-none rounded-lg flex text-[#84979D]  justify-center items-center bg-[#FDFEFF] border-[#DCE3E8] border-[1px]">
                          {weight}
                        </div>
                      </div>
                      <input
                        value={weight}
                        type="range"
                        min={20}
                        max={200}
                        onChange={e => setweight(e.target.value)}
                        style={{
                          background: `linear-gradient(to right, #61AEC9 calc(((${weight} - ${20}) / (${200} - ${20})) * 100%), #E9F4F8 calc(((${age} - ${20}) / (${200} - ${20})) * 100%))`, // Selected area color
                          appearance: "none", // Remove default styling
                          outline: "none", // Remove outline
                          height: "5px", // Height of the track
                          borderRadius: "5px", // Optional: for rounded corners
                          width: "100%", // Full width
                        }}
                        className="custom-range" // Add your custom class if needed
                      />
                    </div>
                    <div className=" flex flex-col gap-2 ">
                      <div className="  tracking-tighter font-medium text-[0.95rem] text-[#3E6775]">
                        Are You An Athlete ?
                      </div>
                      <div className=" flex flex-col gap-2 font-medium">
                        <div
                          onClick={() => {
                            setathlete("Yes");
                          }}
                          className=" cursor-pointer flex gap-2 items-center"
                        >
                          {athlete == "Yes" ? <Selected /> : <Notselected />}
                          Yes
                        </div>
                        <div
                          onClick={() => {
                            setathlete("No");
                          }}
                          className=" cursor-pointer flex gap-2 items-center"
                        >
                          {athlete == "No" ? <Selected /> : <Notselected />}
                          No
                        </div>
                      </div>
                    </div>
                    <div className=" flex flex-col gap-2 ">
                      <div className="  tracking-tighter font-medium text-[0.95rem] text-[#3E6775]">
                        How is your Sleep Quality ?
                      </div>
                      <Select
                        defaultValue="4-5 Hours (Average)"
                        onValueChange={e => {
                          setsleepquality(e);
                        }}
                      >
                        <SelectTrigger className=" w-full">
                          <SelectValue placeholder="0-3 Hours (Bad)" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="0-3 Hours (Bad)">
                            0-3 Hours (Bad)
                          </SelectItem>
                          <SelectItem value="4-5 Hours (Average)">
                            4-5 Hours (Average)
                          </SelectItem>
                          <SelectItem value="6-7 Hours (Good)">
                            6-7 Hours (Good)
                          </SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                  <div
                    id="three"
                    className=" relative  min-w-[100%] max-w-[100%] h-[80%] overflow-y-scroll   gap-8 flex flex-col    "
                  >
                    <div className="p-4 md:p-6 flex flex-col h-max gap-4 ">
                      <div className="  tracking-tighter flex  flex-col gap-4 justify-between font-medium text-[0.95rem] text-[#3E6775]">
                        <div>How Tall Are You ?</div>
                        <div className=" w-[60px] h-[30px] leading-none rounded-lg flex text-[#84979D]    origin-center duration-200  transition-all justify-center items-center bg-[#FDFEFF] border-[#DCE3E8] border-[1px]">
                          {height}
                        </div>
                      </div>
                    </div>
                    <div className=" h-[50%] flex justify-center">
                      <Image
                        style={{
                          scale: heightscale / 150,
                        }}
                        className=" h-full  object-contain  "
                        src={Man}
                      />
                    </div>
                    <div
                      ref={scrollContainerRef}
                      onScroll={handleScroll}
                      onMouseDown={onMouseDown}
                      onMouseLeave={onMouseLeave}
                      onMouseUp={onMouseUp}
                      onMouseMove={onMouseMove}
                      className=" overflow-x-scroll  px-[2rem] relative  items-end  flex min-h-[5.2rem]  scroll-blur"
                    >
                      <div className="flex  relative items-end">
                        {heightData.map((item, index) => (
                          <TooltipProvider key={index} delayDuration={200}>
                            <Tooltip>
                              <TooltipTrigger>
                                <div
                                  onClick={() => {
                                    handleHeightChange(
                                      `${item.ft}'${item.in}`,
                                      item.size
                                    );
                                  }}
                                  className="px-1"
                                >
                                  <div
                                    className={` transition-all duration-100 ${
                                      height === `${item.ft}'${item.in}`
                                        ? "border-[#7B909B] min-h-[60px] max-h-[60px]"
                                        : item.in === 0
                                        ? "border-[#E9E9E9] min-h-[45px] max-h-[45px]"
                                        : "border-[#E9E9E9] min-h-[30px] max-h-[30px]"
                                    } border`}
                                  ></div>
                                </div>
                              </TooltipTrigger>
                              <TooltipContent>
                                <p>
                                  {item.ft}'{item.in}"
                                </p>
                              </TooltipContent>
                            </Tooltip>
                          </TooltipProvider>
                        ))}
                      </div>
                    </div>
                  </div>
                  <div
                    id="four"
                    className=" relative  min-w-[100%] max-w-[100%] h-full overflow-y-scroll   gap-8 flex flex-col   p-4 md:p-6 "
                  >
                    <div className=" flex flex-col gap-2 ">
                      <div className="  tracking-tighter font-medium text-[0.95rem] text-[#3E6775]">
                        Do you have any Food Allergies ?
                      </div>
                      <div className=" flex flex-col gap-2 font-medium">
                        <div
                          onClick={() => {
                            setfoodallergies("yes");
                          }}
                          className=" cursor-pointer flex gap-2 items-center"
                        >
                          {foodallergies == "yes" ? (
                            <Selected />
                          ) : (
                            <Notselected />
                          )}
                          Yes
                        </div>
                        <div
                          onClick={() => {
                            setfoodallergies("no");
                          }}
                          className=" cursor-pointer flex gap-2 items-center"
                        >
                          {foodallergies == "no" ? (
                            <Selected />
                          ) : (
                            <Notselected />
                          )}
                          No
                        </div>
                      </div>
                    </div>
                    <div className=" flex flex-col gap-2 ">
                      <div className="  tracking-tighter font-medium text-[0.95rem] text-[#3E6775]">
                        Select the Allergies you have
                      </div>
                      <Select
                        disabled={foodallergies == "no" ? true : false}
                        onValueChange={e => {
                          setuserfoodallergies(e);
                        }}
                      >
                        <SelectTrigger className=" w-full">
                          <SelectValue placeholder="Select Your allergy type" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="Peanut Allergy">
                            Peanut Allergy
                          </SelectItem>
                          <SelectItem value="Dairy Allergy">
                            Dairy Allergy
                          </SelectItem>
                          <SelectItem value="Soy Allergy">
                            Soy Allergy
                          </SelectItem>
                          <SelectItem value="Tree Nuts Allergy">
                            Tree Nuts Allergy
                          </SelectItem>
                          <SelectItem value="Fish Allergy">
                            Fish Allergy
                          </SelectItem>
                          <SelectItem value="Egg Allergy">
                            Egg Allergy
                          </SelectItem>
                          <SelectItem value="Wheat Allergy">
                            Wheat Allergy
                          </SelectItem>
                          <SelectItem value="Other">Other</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div className=" flex flex-col gap-2 ">
                      <div className="  tracking-tighter font-medium text-[0.95rem] text-[#3E6775]">
                        Do you have any Health Issues ?
                      </div>
                      <div className=" flex flex-col gap-2 font-medium">
                        <div
                          onClick={() => {
                            sethealthissues("yes");
                          }}
                          className=" cursor-pointer flex gap-2 items-center"
                        >
                          {healthissues == "yes" ? (
                            <Selected />
                          ) : (
                            <Notselected />
                          )}
                          Yes
                        </div>
                        <div
                          onClick={() => {
                            sethealthissues("no");
                          }}
                          className=" cursor-pointer flex gap-2 items-center"
                        >
                          {healthissues == "no" ? (
                            <Selected />
                          ) : (
                            <Notselected />
                          )}
                          No
                        </div>
                      </div>
                    </div>
                    <div className=" flex flex-col gap-2 ">
                      <div className="  tracking-tighter font-medium text-[0.95rem] text-[#3E6775]">
                        Select the Issues you have
                      </div>
                      <Select
                        disabled={healthissues == "no" ? true : false}
                        onValueChange={e => {
                          setuserhealthissues(e);
                        }}
                      >
                        <SelectTrigger className=" w-full">
                          <SelectValue placeholder="Select Your allergy type" />
                        </SelectTrigger>
                        <SelectContent className=" max-w-full">
                          <SelectGroup>
                            <SelectItem value="Diabetes">Diabetes</SelectItem>
                            <SelectItem value="Fluctuating Blood Pressure">
                              Fluctuating Blood Pressure
                            </SelectItem>
                            <SelectItem value="Migraine">Migraine</SelectItem>
                            <SelectItem value="Sinuses">Sinuses</SelectItem>
                            <SelectItem value="High Cholesterol">
                              High Cholesterol
                            </SelectItem>
                          </SelectGroup>
                          <SelectGroup>
                            <SelectItem value="Asthma">Asthma</SelectItem>
                            <SelectItem value="Chronic obstructive pulmonary disease (COPD)">
                              Chronic obstructive pulmonary disease (COPD)
                            </SelectItem>
                            <SelectItem value="Obesity">Obesity</SelectItem>
                            <SelectItem value="Heart Disease">
                              Heart Disease
                            </SelectItem>
                          </SelectGroup>
                          <SelectGroup>
                            <SelectItem value="Stroke">Stroke</SelectItem>
                            <SelectItem value="Alzheimer's Disease and Dementia">
                              Alzheimer's Disease and Dementia
                            </SelectItem>
                            <SelectItem value="Gastrointestinal Disorders">
                              Gastrointestinal Disorders
                            </SelectItem>
                            <SelectItem value="Arthritis">Arthritis</SelectItem>
                            <SelectItem value="Other">Other</SelectItem>
                          </SelectGroup>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                  <div
                    id="five"
                    className=" relative  min-w-[100%] max-w-[100%] h-full overflow-y-scroll   gap-8 flex flex-col   p-4 md:p-6 "
                  >
                    <div className=" flex flex-col gap-6">
                      <div className="  tracking-tighter font-medium text-[0.95rem] text-[#3E6775]">
                        What is Your Health Goal ?
                      </div>
                      <div className=" flex justify-between font-medium">
                        <div
                          onClick={() => {
                            sethealthgoal("no goal");
                          }}
                        >
                          <H1 healthgoal={healthgoal} />
                        </div>
                        <div
                          onClick={() => {
                            sethealthgoal("muscle gain");
                          }}
                        >
                          <H2 healthgoal={healthgoal} />
                        </div>
                        <div
                          onClick={() => {
                            sethealthgoal("fat loss");
                          }}
                        >
                          <H3 healthgoal={healthgoal} />
                        </div>
                      </div>
                    </div>
                    <div className=" flex flex-col gap-6">
                      <div className="  tracking-tighter font-medium text-[0.95rem] text-[#3E6775]">
                        How Stressed Are You Generally ?
                      </div>
                      <div className=" flex justify-between font-medium">
                        <div
                          onClick={() => {
                            setstresslevel("low");
                          }}
                        >
                          <S1 stresslevel={stresslevel} />
                        </div>
                        <div
                          onClick={() => {
                            setstresslevel("moderate");
                          }}
                        >
                          <S2 stresslevel={stresslevel} />
                        </div>
                        <div
                          onClick={() => {
                            setstresslevel("high");
                          }}
                        >
                          <S3 stresslevel={stresslevel} />
                        </div>
                      </div>
                    </div>
                    <div className=" flex flex-col gap-6">
                      <div className="  tracking-tighter font-medium text-[0.95rem] text-[#3E6775]">
                        How Exposed Do You Get in Sunlight Daily ?
                      </div>
                      <div className=" flex justify-between font-medium">
                        <div
                          onClick={() => {
                            setsunlightlevel("low");
                          }}
                        >
                          <E1 sunlightlevel={sunlightlevel} />
                        </div>
                        <div
                          onClick={() => {
                            setsunlightlevel("moderate");
                          }}
                        >
                          <E2 sunlightlevel={sunlightlevel} />
                        </div>
                        <div
                          onClick={() => {
                            setsunlightlevel("high");
                          }}
                        >
                          <E3 sunlightlevel={sunlightlevel} />
                        </div>
                      </div>
                    </div>
                  </div>
                  <div
                    id="six"
                    className="relative min-w-[100%] pb-[8rem] md:pb-[8rem] max-w-[100%] h-full overflow-y-scroll gap-8 flex flex-col p-4 md:p-6"
                  >
                    {questions.map((question, questionIndex) => (
                      <div key={question.key} className="flex flex-col gap-2">
                        <div className="tracking-tighter font-medium text-[0.95rem] text-[#3E6775]">
                          {question.text}
                        </div>
                        <div className="flex px-1 pt-[1px]   py-0.5 rounded-full gap-0  bg-[#ffffff]  w-max border-[#F1F1F1] border-[1px]">
                          {question.options.map(option => (
                            <div
                              key={option}
                              className={clsx(
                                "py-2 px-5 cursor-pointer relative z-50 rounded-full transition-all text-[0.85rem] md:text-[0.9rem] duration-1000",
                                responses.energyandfatigue[question.key] ===
                                  option
                                  ? "text-[#FFFFFF]"
                                  : " text-[#84979D]"
                              )}
                              onClick={() =>
                                handleSelection(
                                  "energyandfatigue",
                                  question.key,
                                  option
                                )
                              }
                            >
                              {responses.energyandfatigue[question.key] ===
                                option && (
                                <motion.span
                                  layoutId={question.key}
                                  className="bg-[#61AEC9] absolute top-[2.5px] rounded-full left-0 w-full h-[90%] -z-10 text-[#000000]"
                                />
                              )}
                              <span className=" font-Neue font-medium">
                                {option.charAt(0).toUpperCase() +
                                  option.slice(1)}
                              </span>
                            </div>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                  <div
                    id="seven"
                    className="relative min-w-[100%] max-w-[100%] pb-[8rem] md:pb-[8rem] h-full overflow-y-scroll gap-8 flex flex-col p-4 md:p-6"
                  >
                    {questions1.map((question, questionIndex) => (
                      <div key={question.key} className="flex flex-col gap-2">
                        <div className="tracking-tighter font-medium text-[0.95rem] text-[#3E6775]">
                          {question.text}
                        </div>
                        <div className="flex   px-1 pt-[1px]   py-0.5  rounded-full gap-0  bg-[#ffffff]  w-max border-[#F1F1F1] border-[1px]">
                          {question.options.map(option => (
                            <div
                              key={option}
                              className={clsx(
                                "py-2 px-5 cursor-pointer relative z-50 rounded-full transition-all text-[0.85rem] md:text-[0.9rem] duration-1000",
                                responses.skinhairandnails[question.key] ===
                                  option
                                  ? "text-[#FFFFFF]"
                                  : " text-[#84979D]"
                              )}
                              onClick={() =>
                                handleSelection(
                                  "skinhairandnails",
                                  question.key,
                                  option
                                )
                              }
                            >
                              {responses.skinhairandnails[question.key] ===
                                option && (
                                <motion.span
                                  layoutId={question.key}
                                  className="bg-[#61AEC9] absolute top-[2.5px] rounded-full left-0 w-full h-[90%] -z-10 text-[#000000]"
                                />
                              )}
                              <span className=" font-Neue font-medium">
                                {option.charAt(0).toUpperCase() +
                                  option.slice(1)}
                              </span>
                            </div>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                  <div
                    id="eight"
                    className="relative min-w-[100%] pb-[8rem] md:pb-[8rem] max-w-[100%] h-full overflow-y-scroll gap-8 flex flex-col p-4 md:p-6"
                  >
                    {questions3.map((question, questionIndex) => (
                      <div key={question.key} className="flex flex-col gap-2">
                        <div className="tracking-tighter font-medium text-[0.95rem] text-[#3E6775]">
                          {question.text}
                        </div>
                        <div className="flex   px-1 pt-[1px]   py-0.5  rounded-full gap-0  bg-[#ffffff]  w-max border-[#F1F1F1] border-[1px]">
                          {question.options.map(option => (
                            <div
                              key={option}
                              className={clsx(
                                "py-2 px-5 cursor-pointer relative z-50 rounded-full transition-all text-[0.85rem] md:text-[0.9rem] duration-1000",
                                responses.visionandsensory[question.key] ===
                                  option
                                  ? "text-[#FFFFFF]"
                                  : " text-[#84979D]"
                              )}
                              onClick={() =>
                                handleSelection(
                                  "visionandsensory",
                                  question.key,
                                  option
                                )
                              }
                            >
                              {responses.visionandsensory[question.key] ===
                                option && (
                                <motion.span
                                  layoutId={question.key}
                                  className="bg-[#61AEC9] absolute top-[2.5px] rounded-full left-0 w-full h-[90%] -z-10 text-[#000000]"
                                />
                              )}
                              <span className=" font-Neue font-medium">
                                {option.charAt(0).toUpperCase() +
                                  option.slice(1)}
                              </span>
                            </div>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                  <div
                    id="nine"
                    className="relative pb-[8rem] md:pb-[8rem] min-w-[100%] max-w-[100%] h-full overflow-y-scroll gap-8 flex flex-col p-4 md:p-6"
                  >
                    {questions4.map((question, questionIndex) => (
                      <div key={question.key} className="flex flex-col gap-2">
                        <div className="tracking-tighter font-medium text-[0.95rem] text-[#3E6775]">
                          {question.text}
                        </div>
                        <div className="flex   px-1 pt-[1px]   py-0.5  rounded-full gap-0  bg-[#ffffff]  w-max border-[#F1F1F1] border-[1px]">
                          {question.options.map(option => (
                            <div
                              key={option}
                              className={clsx(
                                "py-2 px-5 cursor-pointer relative z-50 rounded-full transition-all text-[0.85rem] md:text-[0.9rem] duration-1000",
                                responses.muscleandbone[question.key] === option
                                  ? "text-[#FFFFFF]"
                                  : " text-[#84979D]"
                              )}
                              onClick={() =>
                                handleSelection(
                                  "muscleandbone",
                                  question.key,
                                  option
                                )
                              }
                            >
                              {responses.muscleandbone[question.key] ===
                                option && (
                                <motion.span
                                  layoutId={question.key}
                                  className="bg-[#61AEC9] absolute top-[2.5px] rounded-full left-0 w-full h-[90%] -z-10 text-[#000000]"
                                />
                              )}
                              <span className=" font-Neue font-medium">
                                {option.charAt(0).toUpperCase() +
                                  option.slice(1)}
                              </span>
                            </div>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                  <div
                    id="ten"
                    className="relative pb-[8rem] md:pb-[8rem] min-w-[100%] max-w-[100%] h-full overflow-y-scroll gap-8 flex flex-col p-4 md:p-6"
                  >
                    {questions5.map((question, questionIndex) => (
                      <div key={question.key} className="flex flex-col gap-2">
                        <div className="tracking-tighter font-medium text-[0.95rem] text-[#3E6775]">
                          {question.text}
                        </div>
                        <div className="flex   px-1 pt-[1px]   py-0.5  rounded-full gap-0  bg-[#ffffff]  w-max border-[#F1F1F1] border-[1px]">
                          {question.options.map(option => (
                            <div
                              key={option}
                              className={clsx(
                                "py-2 px-5 cursor-pointer relative z-50 rounded-full transition-all text-[0.85rem] md:text-[0.9rem] duration-1000",
                                responses.moodandcognitive[question.key] ===
                                  option
                                  ? "text-[#FFFFFF]"
                                  : " text-[#84979D]"
                              )}
                              onClick={() =>
                                handleSelection(
                                  "moodandcognitive",
                                  question.key,
                                  option
                                )
                              }
                            >
                              {responses.moodandcognitive[question.key] ===
                                option && (
                                <motion.span
                                  layoutId={question.key}
                                  className="bg-[#61AEC9] absolute top-[2.5px] rounded-full left-0 w-full h-[90%] -z-10 text-[#000000]"
                                />
                              )}
                              <span className=" font-Neue font-medium">
                                {option.charAt(0).toUpperCase() +
                                  option.slice(1)}
                              </span>
                            </div>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                  <div
                    id="eleven"
                    className="relative min-w-[100%] pb-[8rem] md:pb-[8rem] max-w-[100%] h-full overflow-y-scroll gap-8 flex flex-col p-4 md:p-6"
                  >
                    {questions6.map((question, questionIndex) => (
                      <div key={question.key} className="flex flex-col gap-2">
                        <div className="tracking-tighter font-medium text-[0.95rem] text-[#3E6775]">
                          {question.text}
                        </div>
                        <div className="flex   px-1 pt-[1px]   py-0.5  rounded-full gap-0  bg-[#ffffff]  w-max border-[#F1F1F1] border-[1px]">
                          {question.options.map(option => (
                            <div
                              key={option}
                              className={clsx(
                                "py-2 px-5 cursor-pointer relative z-50 rounded-full transition-all text-[0.85rem] md:text-[0.9rem] duration-1000",
                                responses.infectionandwoundhealing[
                                  question.key
                                ] === option
                                  ? "text-[#FFFFFF]"
                                  : " text-[#84979D]"
                              )}
                              onClick={() =>
                                handleSelection(
                                  "infectionandwoundhealing",
                                  question.key,
                                  option
                                )
                              }
                            >
                              {responses.infectionandwoundhealing[
                                question.key
                              ] === option && (
                                <motion.span
                                  layoutId={question.key}
                                  className="bg-[#61AEC9] absolute top-[2.5px] rounded-full left-0 w-full h-[90%] -z-10 text-[#000000]"
                                />
                              )}
                              <span className=" font-Neue font-medium">
                                {option.charAt(0).toUpperCase() +
                                  option.slice(1)}
                              </span>
                            </div>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                  <div
                    id="tweleve"
                    className="relative min-w-[100%] max-w-[100%] h-full overflow-y-scroll pb-[8rem] md:pb-[8rem] gap-8 flex flex-col p-4 md:p-6"
                  >
                    {questions7.map((question, questionIndex) => (
                      <div key={question.key} className="flex flex-col gap-2">
                        <div className="tracking-tighter font-medium text-[0.95rem] text-[#3E6775]">
                          {question.text}
                        </div>
                        <div className="flex   px-1 pt-[1px]   py-0.5  rounded-full gap-0  bg-[#ffffff]  w-max border-[#F1F1F1] border-[1px]">
                          {question.options.map(option => (
                            <div
                              key={option}
                              className={clsx(
                                "py-2 px-5 cursor-pointer relative z-50 rounded-full transition-all text-[0.85rem] md:text-[0.9rem] duration-1000",
                                responses.tasteandtemperature[question.key] ===
                                  option
                                  ? "text-[#FFFFFF]"
                                  : " text-[#84979D]"
                              )}
                              onClick={() =>
                                handleSelection(
                                  "tasteandtemperature",
                                  question.key,
                                  option
                                )
                              }
                            >
                              {responses.tasteandtemperature[question.key] ===
                                option && (
                                <motion.span
                                  layoutId={question.key}
                                  className="bg-[#61AEC9] absolute top-[2.5px] rounded-full left-0 w-full h-[90%] -z-10 text-[#000000]"
                                />
                              )}
                              <span className=" font-Neue font-medium">
                                {option.charAt(0).toUpperCase() +
                                  option.slice(1)}
                              </span>
                            </div>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
              <div className="bottom-0 absolute  w-full  flex justify-center pb-4 px-4 md:px-6 ">
                <div className="  flex justify-between items-center border-[#F4F4F4] bg-white border-[1px] rounded-full p-2 w-[100%]  ">
                  <div className=" flex gap-2 items-center">
                    <ProgressBar
                      progress={((tab - 1) / 11) * 100}
                      size={40}
                      strokeWidth={4}
                      circleOneStroke="#E0E0E0"
                      circleTwoStroke="#61AEC9"
                    />
                    <div className=" flex flex-col gap-1 leading-none">
                      <div className=" text-[#71909A]  font-Circular text-[0.75rem]">
                        {tab} of 12
                      </div>
                    </div>
                  </div>
                  <div className=" flex gap-4 h-full items-center">
                    <div
                      onClick={() => {
                        if (tab > 0) {
                          setTab(tab - 1);
                        }
                      }}
                      className=" md:w-[56px]   w-[45px] cursor-pointer"
                    >
                      <Prev />
                    </div>
                    <div
                      onClick={() => {
                        handlenext();
                      }}
                      className=" w-[64px] bg-[#019FF3] font-Circular text-[14px] flex justify-center items-center h-full rounded-full text-[#fff] md:w-[80px]  cursor-pointer"
                    >
                      {loading ? <div className="loader" /> : "Next"}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </SheetContent>
        </Sheet>
      </div>
    </div>
  );
};

export default Button1;
