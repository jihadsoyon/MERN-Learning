import { Button, Table } from '@heroui/react';
import Link from 'next/link';
import React from 'react';

const Userstable = ({ users }) => {

    return (
        <div className='container mx-auto'>
            <Table>
                <Table.ScrollContainer>
                    <Table.Content aria-label="Team members" className="min-w-[600px]">
                        <Table.Header>
                            <Table.Column isRowHeader>Name</Table.Column>
                            <Table.Column>Role</Table.Column>
                            <Table.Column>Status</Table.Column>
                            <Table.Column>Email</Table.Column>
                        </Table.Header>
                        <Table.Body>
                            {
                                users.map(user => {
                                  return  (<Table.Row key={user._id}>
                                        <Table.Cell>{user.userName}</Table.Cell>
                                        <Table.Cell>{user.role}</Table.Cell>
                                        <Table.Cell>{user.email}</Table.Cell>
                                        <Table.Cell className="">
                                            <Link href={`users/${user._id}`}><Button variant="outline">Details</Button></Link>
                                            <Link href={`users/${user._id}`}><Button variant="secondary">Edit</Button></Link>
                                            <Link href={`users/${user._id}`}><Button variant="danger">Delete</Button></Link>

                                        </Table.Cell>
                                    </Table.Row>)
                                })
                            }


                        </Table.Body>
                    </Table.Content>
                </Table.ScrollContainer>
            </Table>
        </div>
    );
};

export default Userstable;