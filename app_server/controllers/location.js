const homelist = (req, res) => {
 res.render('index', { title: 'D.SRINIVAS' });
};
const locationInfo = (req, res) => {
 res.render('index', { title: 'AIML-E' });
};
const addReview = (req, res) => {
 res.render('index', { title: 'GOOD BOY' });
};
module.exports = {
 homelist,
 locationInfo,
 addReview
};