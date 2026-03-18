const express=require('express')
const app = express()



app.use(express.static('public/'))
app.use(express.urlencoded({ extended: true }))
app.use(express.json())


const connection = require('./config/db')
const sliderSchema = require('./model/sliderSchema')

const multer = require('multer')

const storage = multer.diskStorage({
    destination: 'public/upload/',
    filename: (req, file, cb) => {
        cb(null, Date.now() + "_" + file.originalname)
    }
})

const upload = multer({ storage: storage })

const PORT = 3000
const HOST = '127.0.0.1'

app.get('/',(req,res)=>{
    res.render('home.ejs')
})
app.get('/slider', async (req, res) => {
    try {
        const result = await sliderSchema.find();
        const obj = { data: result }
        res.render('sliderPage.ejs', obj)
    } catch (error) {
        console.log(error);
    }
})
app.post('/addslider', upload.single('sliderImage'), async (req, res) => {
    try {
        const { sliderTitle, sliderCaption } = req.body
        const sliderImage = req.file ? req.file.filename : "";

        const result = new sliderSchema({ sliderTitle, sliderCaption, sliderImage })
        await result.save()

        return res.send(`
        <script>
        alert("slide Created Successfully...");
        window.location.href='/dashboard'
        </script>
        `)

    } catch (err) {
        console.log("Internal Server Error" + err)
    }
})
app.get('/dashboard', async (req, res) => {
    try {

        const result = await sliderSchema.find()

        const obj = { data: result }
        res.render('dashboard.ejs', obj)

    } catch (err) {
        console.log("Internal Server Error" + err)
        return res.send("<h1>Internal Server Error</h1>")
    }
})

app.get('/delete/:id', async (req, res) => {
  try {
    const id = req.params.id

    await sliderSchema.findByIdAndDelete(id)

    res.redirect('/dashboard')

  } catch (err) {
    console.log(err)
    res.status(500).send("<h1>Internal Server Error</h1>")
  }
})

//edit

app.get('/edit/:id', async (req, res) => {
    try {
        const id = req.params.id;
        const result = await sliderSchema.findById(id);
        const obj = { data: result }
        res.render('edit.ejs', obj)
    } catch (error) {
        console.log(error);
    }
})
app.post('/updateslider/:id', upload.single('sliderImage'), async (req, res) => {
  try {

    let id = req.params.id

    const { sliderTitle, sliderCaption } = req.body

    const updateData = {
      sliderTitle,
      sliderCaption
    }

    // file validation
    if (req.file) {
      updateData.sliderImage = req.file.filename
    }

    await sliderSchema.findByIdAndUpdate(id, updateData)

    res.redirect('/dashboard')

  } catch (err) {
    console.log(err)
    res.status(500).send("Internal Server Error")
  }
})

app.listen(PORT, HOST, () => {
    console.log(`server is running on http://${HOST}:${PORT}`);

})