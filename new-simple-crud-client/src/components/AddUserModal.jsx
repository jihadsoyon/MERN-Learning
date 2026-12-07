import { Envelope } from "@gravity-ui/icons";
import {
    Button,
    Form,
    Input,
    Label,
    Modal,
    Surface,
    TextField,
} from "@heroui/react";
import { BiEdit, BiUser } from "react-icons/bi";
import { IoMdPersonAdd } from "react-icons/io";

const AddUserModal = ({ createUserAction }) => {

    return (
        <div>
            <Modal>
                <Button variant="secondary">Add user <IoMdPersonAdd /></Button>
                <Modal.Backdrop>
                    <Modal.Container placement="auto">
                        <Modal.Dialog className="sm:max-w-md">
                            <Modal.CloseTrigger />
                            <Modal.Header>
                                <Modal.Icon className="bg-accent-soft text-accent-soft-foreground">
                                    <BiUser className="size-5" />
                                </Modal.Icon>
                                <Modal.Heading>Add user</Modal.Heading>
                                <p className="mt-1.5 text-sm leading-5 text-muted">
                                    Fill out the form below and we'll get back to you. The modal adapts automatically
                                    when the keyboard appears on mobile.
                                </p>
                            </Modal.Header>
                            <Modal.Body className="p-6">
                                <Surface variant="default">
                                    <Form className="flex flex-col gap-4" id="contact-form" action={createUserAction}>
                                        <TextField className="w-full" name="userName" type="text" variant="secondary">
                                            <Label>Name</Label>
                                            <Input placeholder="Enter your name" />
                                        </TextField>
                                        <TextField className="w-full" name="email" type="email" variant="secondary">
                                            <Label>Email</Label>
                                            <Input placeholder="Enter your email" />
                                        </TextField>
                                        <TextField className="w-full" name="role" type="text" variant="secondary">
                                            <Label>Role</Label>
                                            <Input placeholder="Enter your current role" />
                                        </TextField>
                                        <Modal.Footer>
                                            <Button slot="close" variant="secondary">
                                                Cancel
                                            </Button>
                                            <Button form="contact-form" slot="close" type="submit">
                                                Add user
                                            </Button>
                                        </Modal.Footer>
                                    </Form>
                                </Surface>
                            </Modal.Body>
                        </Modal.Dialog>
                    </Modal.Container>
                </Modal.Backdrop>
            </Modal>
        </div>
    );
};

export default AddUserModal;