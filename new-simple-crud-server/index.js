const express = require('express');
const app = express();
const cors = require('cors');
const port = process.env.PORT || 5000;
const { MongoClient, ServerApiVersion, ObjectId } = require('mongodb');

app.use(cors());
app.use(express.json());

const uri = `mongodb://newSimpleCrudUser:txpq6s09tfm7F5yQ@ac-enb2kgw-shard-00-00.xpkoyyu.mongodb.net:27017,ac-enb2kgw-shard-00-01.xpkoyyu.mongodb.net:27017,ac-enb2kgw-shard-00-02.xpkoyyu.mongodb.net:27017/?ssl=true&replicaSet=atlas-mneozp-shard-0&authSource=admin`

const client = new MongoClient(uri, {
    serverApi: {
        version: ServerApiVersion.v1,
        strict: true,
        deprecationErrors: true,
    }
})

app.get('/', (req, res) => {
    res.send('New simple crud server is running')

})


app.listen(port, () => {
    console.log(`Simple CRUD server is running on port ${port}`);
})



const run = async () => {
    try {
        await client.connect();
        const db = client.db('simpleCrud');
        const userCollection = db.collection('users');
        app.get('/users', async (req, res) => {
            const cursor = userCollection.find();
            const result = await cursor.toArray();
            res.send(result);

        });

        app.get('/users/:id', async (req, res) => {
            const id = req.params.id;
            const query = {
                _id: new ObjectId(id)
            }
            const user = await userCollection.findOne(query)

            console.log("usersID", id);
            res.send(user);
        });

        app.post('/users', async (req, res) => {
            const newUser = req.body;
            console.log('user about to inserted', newUser);
            const result = await userCollection.insertOne(newUser);
            res.send(result);
        })

        app.patch('/users/:id', async(req, res) => {
            const id = req.params.id;
            const filter = {
                _id: new ObjectId(id)
            }

            const modifiedUser = req.body;

            const updatedDocument = {
                $set: {
                   userName: modifiedUser.userName,
                   email: modifiedUser.email,
                   role: modifiedUser.role
                }
            }

            const result = await userCollection.updateOne(filter, updatedDocument);
            res.send(result);

        })

        app.delete('/users/:id', async (req, res) => {
            const id = req.params.id;
            const query = {
                _id: new ObjectId(id)
            }
            const result = await userCollection.deleteOne(query);
            res.send(result);
        })

        await client.db('admin').command({ ping: 1 });
        console.log("You successfully connected to MongoDB!");
    } finally {
        // await client.close();
    }


}

run().catch(console.dir)