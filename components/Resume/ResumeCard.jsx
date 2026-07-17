import { useTheme } from "next-themes";
import { MdOutlineBusinessCenter, MdOutlineSchool } from "react-icons/md";

const ResumeCard = () => {
  const { theme } = useTheme();

  const resumeData = [
    {
      title: "Education",
      icon: <MdOutlineBusinessCenter />,
      items: [
        {
          id: 3,
          date: "AUG 2018 - DEC 2020",
          title: "Computer Science",
          place: "Southeast Community College, Lincoln",
          bg: "#FFF4F4",
        },
      ],
    },
    {
      title: "Experience",
      icon: <MdOutlineSchool />,
      items: [
        {
          date: "MAR 2022 - PRESENT",
          title: "Software Engineer 2",
          place: "Maxim Healthcare Staffing",
          bg: "#F2F4FF",
        },
        {
          date: "JAN 2021 - MAR 2022",
          title: "Software Engineer",
          place: "National Institute of Standards and Technology",
          bg: "#EEF5FA",
        },
        {
          date: "JUNE 2020 - JAN 2021",
          title: ".Net Developer",
          place: "BrightKey",
          bg: "#EEF5FA",
        },
  
        {
          date: "JANUARY 2020 - MAY 2020",
          title: "Full Stack Angular + .NET Developer",
          place: "Coder Foundry",
          bg: "#F2F4FF",
        },
  
        {
          date: "MARCH 2018 - DECEMBER 2019",
          title: "Full Stack .NET/Web Developer",
          place: "DL Solutions",
          bg: "#EEF5FA",
        },
      ],
    }
  ];

  return (
    <>
      {resumeData.map((item, key) => (
        <div key={key}>
          <div className="flex items-center space-x-2 mb-4">
            <div className="text-6xl text-[#F95054]">{item.icon}</div>
            <h4 className="text-5xl dark:text-white font-medium">
              {item.title}
            </h4>
          </div>

          {item.items.map((singleItem, singleKey) => (
            <div
              className="py-4 pl-5 pr-3 space-y-2 mb-6 rounded-lg  dark:border-[#212425] dark:border-2"
              style={{
                background: `${
                  theme === "dark" || theme === undefined ? "transparent" : singleItem?.bg
                }`,
              }}
              key={singleKey}
            >
              <span className="text-tiny text-gray-lite dark:text-[#b7b7b7]">
                {singleItem.date}
              </span>
              <h3 className="text-xl dark:text-white"> {singleItem.title} </h3>
              <p className="dark:text-[#b7b7b7]">{singleItem.place}</p>
            </div>
          ))}
        </div>
      ))}
    </>
  );
};

export default ResumeCard;
