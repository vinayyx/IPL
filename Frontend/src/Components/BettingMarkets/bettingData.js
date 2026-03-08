// Components/BettingMarkets/bettingData.js

export const bettingData = {
    tabs: [
        { label: "ALL", count: 15 },
        { label: "Innings", count: 9 },
        { label: "Overs", count: 2 },
        { label: "Extras", count: 3 },
        { label: "Final", count: 3 },
    ],

    markets: [
        {
            id: 1,
            title: "Winner (incl. super over)",
            category: "Innings",
            options: [
                { label: "New Zealand", odds: "2.95" },
                { label: "India", odds: "1.40" },
            ],
        },
        {
            id: 2,
            title: "First innings – India total",
            category: "Innings",
            options: [
                { label: "Over 209.5", odds: "1.87" },
                { label: "Under 209.5", odds: "1.87" },
            ],
        },
        {
            id: 3,
            title: "Extras – Total wides",
            category: "Extras",
            options: [
                { label: "Over 4.5", odds: "1.95" },
                { label: "Under 4.5", odds: "1.82" },
            ],
        },


        {
            id: 4,
            title: "Extras – Total wides",
            category: "Overs",
            options: [
                { label: "Over 4.5", odds: "1.95" },
                { label: "Under 4.5", odds: "1.82" },
            ],
        },


        {
            id: 5,
            title: "Extras – Total wides",
            category: "Final",
            options: [
                { label: "Over 4.5", odds: "1.95" },
                { label: "Under 4.5", odds: "1.82" },
            ],
        },

         {
            id: 5,
            title: "Extras – Total wides",
            category: "Final",
            options: [
                { label: "Over 4.5", odds: "1.95" },
                { label: "Under 4.5", odds: "1.82" },
            ],
        },
    ],
};