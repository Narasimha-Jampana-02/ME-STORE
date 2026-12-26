/*
==========================================
          SEARCHBAR - CODE INDEX
==========================================

1. CSS import
2. Component and props
3. SearchBar UI
   3.1 Search icon
   3.2 Search input
   3.3 Clear button
4. Export component

==========================================
*/


// ==========================================
// 1. CSS IMPORT
// ==========================================

import "./SearchBar.css";


// ==========================================
// 2. SEARCHBAR COMPONENT AND PROPS
// ==========================================

function SearchBar({

    // Current search value
    value,

    // Parent state update function
    onChange,

    // Default placeholder
    placeholder = "Search products..."

}) {


    // ==========================================
    // 3. SEARCHBAR UI
    // ==========================================

    return (

        <div className="searchbar-container">


            {/* 3.1 Search icon */}

            <span
                className="searchbar-icon"
                aria-hidden="true"
            >

                🔍

            </span>



            {/* 3.2 Search input */}

            <input

                type="search"

                className="searchbar-input"

                placeholder={placeholder}

                aria-label={placeholder}

                value={value}

                onChange={e =>
                    onChange(e.target.value)
                }

            />



            {/* 3.3 Clear button */}

            {value && (

                <button

                    type="button"

                    className="searchbar-clear"

                    aria-label="Clear search"

                    onClick={() => onChange("")}

                >

                    ×

                </button>

            )}

        </div>
    );
}



// ==========================================
// 4. EXPORT COMPONENT
// ==========================================

export default SearchBar;