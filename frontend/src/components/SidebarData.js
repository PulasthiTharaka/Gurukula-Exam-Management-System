import React from "react";
import * as IoIcons from "react-icons/io";
import * as RiIcons from "react-icons/ri";

export const SidebarData = [
{
	title: "Enrolment",
	path: "/viewe",
	icon: <IoIcons.IoIosPaper />,
},
{
	title: "Examination",
	path: "/exam",
	icon: <IoIcons.IoIosPaper />,
	iconClosed: <RiIcons.RiArrowDownSFill />,
	iconOpened: <RiIcons.RiArrowUpSFill />,

	subNav: [
	{
		title: "Question Bank",
		path: "/exam",
		icon: <IoIcons.IoIosPaper />,
	},
	{
		title: "Result Sheets",
		path: "/allmarks",
		icon: <IoIcons.IoIosPaper />,
	},
	],
},
];
