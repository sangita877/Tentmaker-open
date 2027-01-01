const express = require("express");
const path = require("path");

const app = express();

app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "src", "views"));
app.use(express.static(path.join(__dirname, "public")));

app.get("/", (req, res) => {
  res.render("home", {
    person: { name: "Member" },
    groups: [],
  });
});

app.get("/login", (req, res) => {
  res.render("login");
});

app.get("/groups", (req, res) => {
  res.render("groups", {
    groups: [
      {
        name: "Young Adults Bible Study",
        category: "Bible Study",
        description: "A welcoming space to explore scripture and encourage one another.",
        meeting: "Thursdays · 6:30 PM",
        member_count: 12,
      },
      {
        name: "Sunday Community",
        category: "Fellowship",
        description: "Build friendships and share life together throughout the week.",
        meeting: "Sundays · 11:00 AM",
        member_count: 18,
      },
      {
        name: "Prayer Circle",
        category: "Prayer",
        description: "Come together to pray, listen, and support our community.",
        meeting: "Wednesdays · 7:00 PM",
        member_count: 9,
      },
    ],
  });
});

app.get("/roster", (req, res) => {
  res.render("roster", {
    groupName: "Young Adults Bible Study",
    members: [
      { name: "Maya Johnson", email: "maya@example.com", role: "Group leader", joined: "Jan 2025" },
      { name: "Daniel Lee", email: "daniel@example.com", role: "Member", joined: "Mar 2025" },
      { name: "Ava Patel", email: "ava@example.com", role: "Member", joined: "Apr 2025" },
      { name: "Noah Williams", email: "noah@example.com", role: "Member", joined: "Jun 2025" },
    ],
  });
});

app.get("/discussion", (req, res) => {
  res.render("discussion", {
    discussions: [
      {
        title: "What has encouraged you this week?",
        author: "Maya Johnson",
        group: "Young Adults Bible Study",
        time: "2 hours ago",
        category: "Encouragement",
        body: "I would love to hear one small thing that brought you hope or helped you feel supported this week.",
        likes: 8,
        replies: 4,
      },
      {
        title: "Notes from Sunday's gathering",
        author: "Daniel Lee",
        group: "Sunday Community",
        time: "Yesterday",
        category: "Group update",
        body: "Thanks to everyone who joined us. Here are a few thoughts and questions to keep reflecting on together.",
        likes: 5,
        replies: 2,
      },
      {
        title: "Prayer requests for this week",
        author: "Ava Patel",
        group: "Prayer Circle",
        time: "Monday",
        category: "Prayer",
        body: "Share a request if you would like the group to keep you in prayer this week.",
        likes: 11,
        replies: 6,
      },
    ],
  });
});

const port = process.env.PORT || 3000;

app.listen(port, () => {
  console.log(`Server running at http://localhost:${port}`);
});
