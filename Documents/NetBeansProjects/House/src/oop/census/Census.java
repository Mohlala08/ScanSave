/*
 * Click nbfs://nbhost/SystemFileSystem/Templates/Licenses/license-default.txt to change this license
 * Click nbfs://nbhost/SystemFileSystem/Templates/Classes/Class.java to edit this template
 */
package oop.census;
import java.util.ArrayList;
import oop.household.Household;

public class Census {
    private int year;
    private ArrayList<Household> households;

    public Census(int year) {
        this.year = year;
    }

    public Census(int year, ArrayList<Household> households) {
        this.year = year;
        this.households = households;
    }

    public int getYear() {
        return year;
    }

    public ArrayList<Household> getHouseholds() {
        return households;
    }
    
    public void conductCensus(String a,int i1)
    {
        for(int i=0;i<households.size();i++)
        {
            
        }
    }
    
}
