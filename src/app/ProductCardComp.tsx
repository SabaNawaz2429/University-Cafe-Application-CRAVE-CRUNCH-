import ProductCard from '@/Components1/ProductCard'
import { ScrollView } from 'react-native'
export default function ProductCardComp(){
    return( 
        <ScrollView>

        <ProductCard
        image='https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQXCWszSTCVxcTsNwSfAJ3tk6m6gCialbaubyi-QhHC5Q&s=10'
        name='BUBU&DUDU'
        price="Unlimited"

        />
         <ProductCard
        image='https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTbziTNcm2WV9iByB4Bor-mJzai-A4VCBJnetTzGc58Dg&s=10'
        name='BUBU&DUDU'
        price="Unlimited"
        />
         <ProductCard
        image='https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTbziTNcm2WV9iByB4Bor-mJzai-A4VCBJnetTzGc58Dg&s=10'
        name='BUBU&DUDU'
        price="Unlimited"
        />
        </ScrollView>

    )
}
