import React, { useContext } from 'react';
import './ExploreMenu.css';
import { StoreContext } from '../../Context/StoreContext';

const ExploreMenu = (props) => {

    const { menu_list } = useContext(StoreContext);

    return (
        <div className="explore-menu">

            <h1>Explore our menu</h1>

            <p>
                Choose from a diverse menu featuring a variety of dishes.
            </p>

            <div className="explore-menu-list">

                {menu_list.map((item, index) => {

                    return (
                        <div
                            key={index}
                            onClick={() => props.setCategory(item.menu_name)}
                        >

                            <img
                                src={item.menu_image}
                                alt=""
                            />

                            <p>{item.menu_name}</p>

                        </div>
                    );

                })}

            </div>

            <hr />

        </div>
    );
};

export default ExploreMenu;