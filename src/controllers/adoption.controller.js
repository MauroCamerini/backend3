import { Router } from 'express';
import { adoptions } from '../data/adoptions.js';

const router = Router();

export async function getAllAdoptions(req, res) {
    return res.status(200).json(
      adoptions
    )
}

export async function insertAdoption(req, res) {


    const {petId, userId} = req.body;

    // Verifica integridad de los datos
    if (
        petId === undefined ||
        userId === undefined ||
        !Number.isInteger(petId) ||
        !Number.isInteger(userId)
    ) {
        return res.status(400).json({
            error: "petId y userId son obligatorios y deben ser enteros."
        });
    }

    const newAdoption = {
        id: adoptions.length + 1,
        petId, userId,
        status:"pending"
    }

    adoptions.push(newAdoption)

    return res.status(201).json(newAdoption)
}

export async function getAdoptionById(req, res) {
    const { id } = req.params;

    const match = adoptions.find(value => value.id == id)

    if(match) {
        return res.status(200).json(match)
    } else{
        return res.status(404).json({message: "Not found"})
    }

}


export default router;