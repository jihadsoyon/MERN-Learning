"use client"

import { FloppyDisk } from "@gravity-ui/icons";
import {
    Button,
    Description,
    FieldError,
    FieldGroup,
    Fieldset,
    Form,
    Input,
    Label,
    TextField,
} from "@heroui/react";
import { redirect } from "next/navigation";
const NweUserPage = () => {

    const onSubmit = async(e) => {
        e.preventDefault();
        const formData = new FormData(e.target);
        const newUsers = Object.fromEntries(formData.entries());
        console.log("new user data", newUsers);

      const req = await  fetch('http://localhost:8000/users', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(newUsers)
        })

       const res = await req.json();
       console.log('created user', res); 

       if(res.success){
        alert('User created successfully');
        redirect('/users')
       }

    }




    return (
        <div className="">
            <h2 className="text-center">Create a new user</h2>
            <div className="flex justify-center items-center">
                <Form className="w-full max-w-96" onSubmit={onSubmit}>
                    <Fieldset>
                        <FieldGroup>
                            <TextField
                                isRequired
                                name="name"
                                validate={(value) => {
                                    if (value.length < 3) {
                                        return "Name must be at least 3 characters";
                                    }
                                    return null;
                                }}
                            >
                                <Label>Name</Label>
                                <Input placeholder="John Doe" />
                                <FieldError />
                            </TextField>
                            <TextField isRequired name="email" type="email">
                                <Label>Email</Label>
                                <Input placeholder="john@example.com" />
                                <FieldError />
                            </TextField>
                        </FieldGroup>
                        <Fieldset.Actions>
                            <Button type="submit">
                                <FloppyDisk />
                                Create User
                            </Button>
                            <Button type="reset" variant="secondary">
                                Cancel
                            </Button>
                        </Fieldset.Actions>
                    </Fieldset>
                </Form>
            </div>

        </div>
    );
};

export default NweUserPage;